"use client";

import dynamic from "next/dynamic";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { ReaderSkeleton } from "@/components/reader/ReaderStates";

// The reader depends on browser-only APIs (audio, localStorage, matchMedia).
const Main = dynamic(
  () => import("@/components/Main").then((mod) => ({ default: mod.Main })),
  { ssr: false, loading: () => <ReaderSkeleton /> },
);

export default function Home() {
  return (
    <QueryProvider>
      <Main />
    </QueryProvider>
  );
}
