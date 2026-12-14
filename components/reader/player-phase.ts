import type { AudioState } from "@/lib/types";
import { formatTime } from "@/lib/format";

/**
 * The one distinct state the player is in. Every piece of player UI (icon,
 * label, status line, main-button action) is derived from this, so adding a
 * state means adding a case here, not threading another flag through JSX.
 */
export type PlayerPhase =
  | "error"
  | "finished"
  | "loading"
  | "playing"
  | "paused"
  | "idle";

export function getPlayerPhase(state: AudioState): PlayerPhase {
  if (state.hasError) return "error";
  if (state.isFinished) return "finished";
  if (state.isLoading && state.isPlaying) return "loading";
  if (state.isPlaying) return "playing";
  if (state.currentTime > 0) return "paused";
  return "idle";
}

/** Accessible label for the main play button. */
export const MAIN_BUTTON_LABEL: Record<PlayerPhase, string> = {
  error: "Cuba lagi",
  finished: "Ulang dari awal",
  loading: "Jeda bacaan",
  playing: "Jeda bacaan",
  paused: "Mainkan bacaan",
  idle: "Mainkan bacaan",
};

/** The status line under the ayah title. */
export function getStatusText(
  phase: PlayerPhase,
  { currentTime, duration }: AudioState,
  position: { index: number; total: number },
): string {
  const time = `${formatTime(currentTime)} / ${formatTime(duration)}`;
  switch (phase) {
    case "error":
      return "Audio gagal dimuatkan. Cuba lagi.";
    case "finished":
      return "Bacaan Manzil selesai.";
    case "loading":
      return "Memuatkan audio…";
    case "playing":
      return time;
    case "paused":
      return `Dijeda, ${time}`;
    case "idle":
      return `Ayat ${position.index + 1} daripada ${position.total}`;
  }
}

/** Fraction of the current ayah played, 0 to 1. */
export function getProgress({ currentTime, duration }: AudioState): number {
  return duration > 0 && isFinite(duration)
    ? Math.min(1, currentTime / duration)
    : 0;
}
