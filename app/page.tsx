"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import dynamic from "next/dynamic";
import { ReaderSkeleton } from "@/components/reader/ReaderStates";

const Main = dynamic(
  () => import("@/components/Main").then((mod) => ({ default: mod.Main })),
  {
    ssr: false,
    loading: () => <ReaderSkeleton />,
  },
);

export default function Home() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 3,
            staleTime: 1000 * 60 * 5, // 5 minutes
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <Main />
    </QueryClientProvider>
  );
}
