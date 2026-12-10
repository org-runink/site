#!/bin/sh
# install.sh: the one-line installer for a single-node Runink BARN with a read-only SQL endpoint.
#
#   curl -fsSL https://runink.org/barn/install.sh | sh
#   curl -fsSL https://runink.org/barn/install.sh | sh -s -- --dry-run
#   curl -fsSL https://runink.org/barn/install.sh | sh -s -- --version 0.1.0
#   curl -fsSL https://runink.org/barn/install.sh | sh -s -- --listen 0.0.0.0:5433     (extra flags go to `up`)
#
# Linux only (x86_64 for now). No sudo: everything lands under your home directory
# (~/.local/bin, ~/.local/share/runink-barn*). It downloads one archive and SHA256SUMS, checks the
# checksum BEFORE running anything, then runs `runink-barn-install up`. It sends nothing anywhere
# except the download requests. Re-running it is safe (same version: nothing is re-installed).
# Environment (testing and mirrors): BARN_INSTALL_BASE_URL, BARN_KEY_FPR, BARN_KEY_URL.
#
# The whole script is one function called on the LAST line: a download cut short never runs half of it.

barn_install_main() {
	set -eu
	BASE="${BARN_INSTALL_BASE_URL:-https://runink.org/barn/releases}"
	KEY_FPR="${BARN_KEY_FPR:-95C0A7B97D547413E42660DDB06FE75626F15BF3}"   # the owner's release-signing key (same key as the River package repo); BARN_KEY_FPR overrides
	KEY_URL="${BARN_KEY_URL:-https://runink.org/.well-known/gpg-key.txt}"
	DRY=0; VER=latest; REST=""
	while [ $# -gt 0 ]; do
		case "$1" in
			--dry-run) DRY=1 ;;
			--version) [ $# -ge 2 ] || { echo "install.sh: --version needs a value" >&2; exit 2; }; VER="$2"; shift ;;
			-h|--help) echo "usage: curl -fsSL https://runink.org/barn/install.sh | sh -s -- [--dry-run] [--version V] [options for 'runink-barn-install up']"; exit 0 ;;
			*) REST="$REST $(printf '%s' "$1" | sed "s/'/'\\\\''/g; s/^/'/; s/\$/'/")" ;;
		esac
		shift
	done
	case "$VER" in ""|*[!A-Za-z0-9._-]*) echo "install.sh: bad --version" >&2; exit 2 ;; esac

	say() { printf '==> %s\n' "$*"; }
	die() { printf 'install.sh: %s\n' "$*" >&2; exit 1; }

	os="${BARN_UNAME_S:-$(uname -s)}"; arch="${BARN_UNAME_M:-$(uname -m)}"
	[ "$os" = Linux ] || die "BARN installs on Linux only for now (this system reports: $os)."
	case "$arch" in
		x86_64|amd64) arch=x86_64 ;;
		*) die "only x86_64 Linux is built for now (this machine is $arch); aarch64 is not available yet." ;;
	esac
	[ "$(id -u)" != 0 ] || die "do not run this as root; it installs into your home directory and needs no sudo."
	[ -n "${HOME:-}" ] || die "HOME is not set."

	if command -v curl >/dev/null 2>&1; then
		fetch() { curl -fsSL --proto '=https,file,http' -o "$2" "$1"; }
	elif command -v wget >/dev/null 2>&1; then
		fetch() { wget -q -O "$2" "$1"; }
	else die "need curl or wget."; fi
	command -v sha256sum >/dev/null 2>&1 || die "need sha256sum."
	command -v tar >/dev/null 2>&1 || die "need tar."

	tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT INT TERM
	url="$BASE/$VER"
	arc="runink-barn-install-linux-$arch.tar.gz"
	say "downloading $arc and SHA256SUMS ($VER)"
	fetch "$url/$arc" "$tmp/$arc" || die "could not download $url/$arc"
	fetch "$url/SHA256SUMS" "$tmp/SHA256SUMS" || die "could not download $url/SHA256SUMS"

	if fetch "$url/SHA256SUMS.asc" "$tmp/SHA256SUMS.asc" 2>/dev/null; then
		[ -n "$KEY_FPR" ] || die "a signature is published but no key fingerprint is pinned in this script: refusing (set BARN_KEY_FPR only if you know what you are trusting)."
		command -v gpg >/dev/null 2>&1 || die "a signature is published but gpg is not installed: refusing."
		export GNUPGHOME="$tmp/gnupg"; mkdir -m 700 "$GNUPGHOME"
		fetch "$KEY_URL" "$tmp/key.asc" || die "could not fetch the signing key"
		gpg --batch -q --import "$tmp/key.asc" 2>/dev/null || die "the signing key did not import"
		gpg --batch --with-colons --fingerprint 2>/dev/null | sed -n 's/^fpr:::::::::\([0-9A-F]*\):.*/\1/p' | grep -qx "$KEY_FPR" || die "the signing key does not have the pinned fingerprint"
		gpg --batch -q --verify "$tmp/SHA256SUMS.asc" "$tmp/SHA256SUMS" 2>/dev/null || die "bad signature on SHA256SUMS"
		say "signature on SHA256SUMS verified"
	else
		say "NOTE: no signature is published for this release. The checksum below only catches a damaged download; it cannot prove who published the file."
	fi

	want="$(sed -n "s/^\([0-9a-fA-F]\{64\}\)[ *]*$arc\$/\1/p" "$tmp/SHA256SUMS" | head -n 1)"
	[ -n "$want" ] || die "SHA256SUMS has no entry for $arc"
	got="$(sha256sum "$tmp/$arc" | cut -d' ' -f1)"
	[ "$want" = "$got" ] || die "checksum mismatch for $arc: refusing to unpack or run anything."
	say "checksum ok"

	stage="$tmp/stage"; mkdir "$stage"
	tar -xzf "$tmp/$arc" -C "$stage" --no-same-owner || die "could not unpack $arc"
	[ -x "$stage/runink-barn-install" ] && [ -d "$stage/bundle" ] || die "the archive does not have the expected layout"
	ver="$("$stage/runink-barn-install" version | sed -n 's/.*"version":"\([^"]*\)".*/\1/p')"
	[ -n "$ver" ] || die "could not read the installer version"

	if [ "$DRY" = 1 ]; then
		say "dry run: would install runink-barn-install $ver into $HOME/.local/bin, then run: runink-barn-install up$REST"
		eval "set -- up --dry-run --bundle '$stage/bundle' $REST"
		"$stage/runink-barn-install" "$@"
		return
	fi

	data="${XDG_DATA_HOME:-$HOME/.local/share}/runink-barn-dist"
	dest="$data/$ver"
	if [ -x "$dest/runink-barn-install" ] && [ "$(sha256sum "$dest/runink-barn-install" | cut -d' ' -f1)" = "$(sha256sum "$stage/runink-barn-install" | cut -d' ' -f1)" ]; then
		say "runink-barn-install $ver is already installed"
	else
		mkdir -p "$data"; rm -rf "$dest.new"; mv "$stage" "$dest.new"; rm -rf "$dest"; mv "$dest.new" "$dest"
		say "installed runink-barn-install $ver in $dest"
	fi
	mkdir -p "$HOME/.local/bin"
	ln -sf "$dest/runink-barn-install" "$HOME/.local/bin/runink-barn-install"
	case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *) say "NOTE: add $HOME/.local/bin to your PATH to run runink-barn-install later." ;; esac
	say "starting BARN: runink-barn-install up$REST"
	eval "set -- up --bundle '$dest/bundle' $REST"
	"$dest/runink-barn-install" "$@"
}

barn_install_main "$@"
