/**
 * Google Play store badge.
 *
 * A live listing needs a real URL. Without one the badge says the app is coming
 * to Google Play shortly and stays inert, instead of sending people to a
 * destination that does not exist.
 */
type Props = {
  /** Google Play listing URL. Null while no listing exists. */
  href: string | null;
  /** Product name, used for the accessible label. */
  product: string;
};

const topLine = { live: "Get it on", soon: "Coming soon on" } as const;

export function GooglePlayBadge({ href, product }: Props) {
  const inner = (
    <>
      <svg className="gp-mark" viewBox="0 0 40 44" aria-hidden="true" focusable="false">
        <path
          d="M2.5 1.6C2.2 2 2 2.6 2 3.4v37.2c0 .8.2 1.4.5 1.8l.1.1L21 22.2v-.4L2.6 1.5l-.1.1z"
          fill="#00d7fe"
        />
        <path
          d="M27.6 32.5 21 26.1v-.4l6.6-6.5.1.1 7.8 4.5c2.2 1.2 2.2 3.3 0 4.5l-7.9 4.2z"
          fill="#ffce00"
        />
        <path d="M27.7 32.4 21 25.9 2.5 44.2c.7.8 1.9.9 3.2.1l22-11.9z" fill="#ff3a44" />
        <path d="M27.7 13.6 5.7 1.7C4.4.9 3.2 1 2.5 1.8L21 19.9l6.7-6.3z" fill="#00f076" />
      </svg>
      <span className="gp-text">
        <span className="gp-top">{href ? topLine.live : topLine.soon}</span>
        <span className="gp-name">Google Play</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className="gp-badge gp-badge-live"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Get ${product} on Google Play`}
      >
        {inner}
      </a>
    );
  }

  return (
    <span
      className="gp-badge gp-badge-soon"
      aria-disabled="true"
      title={`${product} is coming to Google Play shortly`}
    >
      {inner}
    </span>
  );
}
