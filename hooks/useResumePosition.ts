import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "manzil:last-ayah";

function read(): number | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const value = Number.parseInt(raw, 10);
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function write(value: number) {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Private mode or blocked storage: resume is a convenience only.
  }
}

/**
 * Remembers the ayah where the reciter stopped, and offers it back once on
 * the next visit. A completed recital resets the bookmark to the start.
 */
export function useResumePosition(
  currentIndex: number,
  totalVerses: number,
  isFinished: boolean,
) {
  const [saved, setSaved] = useState<number | null>(null);
  const hydrated = useRef(false);

  // Read once, after verses exist
  useEffect(() => {
    if (hydrated.current || totalVerses === 0) return;
    hydrated.current = true;
    const value = read();
    if (value !== null && value > 0 && value < totalVerses) setSaved(value);
  }, [totalVerses]);

  // Persist progress (skip the initial index-0 render so it can't clobber)
  useEffect(() => {
    if (!hydrated.current || totalVerses === 0) return;
    if (currentIndex === 0 && saved !== null) return;
    write(currentIndex);
  }, [currentIndex, totalVerses, saved]);

  useEffect(() => {
    if (isFinished) write(0);
  }, [isFinished]);

  return {
    savedIndex: saved,
    dismiss: () => setSaved(null),
  };
}
