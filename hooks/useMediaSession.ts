import { useEffect } from "react";

interface MediaSessionOptions {
  title: string;
  onPlay: () => void;
  onPause: () => void;
  /** Omit to disable the control (e.g. on the last ayah). */
  onNext?: () => void;
  onPrevious?: () => void;
}

const ARTIST = "Mishary Rashid Alafasy";
const ALBUM = "Quran Manzil";
const ARTWORK: MediaImage[] = [
  { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
];

/** Lock-screen and headset controls for phones. */
export function useMediaSession({
  title,
  onPlay,
  onPause,
  onNext,
  onPrevious,
}: MediaSessionOptions) {
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator))
      return;

    const session = navigator.mediaSession;
    session.metadata = new MediaMetadata({
      title,
      artist: ARTIST,
      album: ALBUM,
      artwork: ARTWORK,
    });
    session.setActionHandler("play", onPlay);
    session.setActionHandler("pause", onPause);
    session.setActionHandler("nexttrack", onNext ?? null);
    session.setActionHandler("previoustrack", onPrevious ?? null);
  }, [title, onPlay, onPause, onNext, onPrevious]);
}
