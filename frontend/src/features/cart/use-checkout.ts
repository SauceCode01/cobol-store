import { useMutation, useQueryClient } from "@tanstack/react-query";
import { checkout } from "./api";

export function useCheckout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: checkout,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["cart"] }),
        queryClient.invalidateQueries({ queryKey: ["items"] }),
      ]),
  });
}
