// SPDX-License-Identifier: LicenseRef-Runink-Proprietary
// SPDX-FileCopyrightText: 2026 Runink
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { reducedMotion } from "@/motion/reduced";
import { delayAfter, tokenize } from "./reveal";

export interface Reveal {
  /** The part of the text to show now (always whole words). */
  shown: string;
  /** True while words are still being added. */
  revealing: boolean;
  /** Shows the full text at once. */
  stop: () => void;
}

/**
 * Reveals `text` word by word, one setTimeout at a time. `animate` is read when the message first
 * appears: false, or reduced motion, shows everything at once. Turning `animate` off later (a new
 * message was sent) also shows everything. `onTick` runs after each reveal step; `onDone` runs once
 * when an animated reveal ends, by itself or by stop().
 */
export function useReveal(
  text: string,
  animate: boolean,
  hooks: { onTick?: (() => void) | undefined; onDone?: (() => void) | undefined } = {},
): Reveal {
  const tokens = useMemo(() => tokenize(text), [text]);
  const total = tokens.length;
  // Decided once, at mount: the reveal never restarts for the same message.
  const [skip] = useState(() => !animate || reducedMotion());
  const [count, setCount] = useState(() => (skip ? total : Math.min(1, total)));
  const [stopped, setStopped] = useState(false);
  const revealing = animate && !skip && !stopped && count < total;

  const tickRef = useRef(hooks.onTick);
  const doneRef = useRef(hooks.onDone);
  tickRef.current = hooks.onTick;
  doneRef.current = hooks.onDone;
  const fired = useRef(false);

  useEffect(() => {
    if (!revealing) return;
    const t = setTimeout(() => setCount((c) => c + 1), delayAfter(tokens[count - 1] ?? ""));
    return () => clearTimeout(t);
  }, [revealing, count, tokens]);

  useEffect(() => {
    tickRef.current?.();
  }, [count]);

  useEffect(() => {
    if (!animate || revealing || fired.current) return;
    fired.current = true;
    doneRef.current?.();
  }, [animate, revealing]);

  const stop = useCallback(() => setStopped(true), []);
  const full = !animate || skip || stopped;
  return { shown: full ? text : tokens.slice(0, count).join(""), revealing, stop };
}
