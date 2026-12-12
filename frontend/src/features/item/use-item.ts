import { useQuery } from "@tanstack/react-query";
import { fetchItem } from "./api";

export function useItem(id: number) {
  return useQuery({ queryKey: ["items", id], queryFn: () => fetchItem(id) });
}
