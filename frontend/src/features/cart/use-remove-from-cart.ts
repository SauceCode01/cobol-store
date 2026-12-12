import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFromCart } from "./api";

export function useRemoveFromCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeFromCart,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}
