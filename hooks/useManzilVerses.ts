import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getVersesQueryOptions } from "@/query/getVersesQueryOptions";
import { useReaderStore } from "@/store/reader-store";

/** Loads the Manzil ayat and hands them to the reader store. */
export function useManzilVerses() {
  const setVerses = useReaderStore((s) => s.setVerses);
  const { data, isLoading, error, refetch } = useQuery(getVersesQueryOptions());

  useEffect(() => {
    if (data) setVerses(data);
  }, [data, setVerses]);

  return { isLoading, error, refetch };
}
