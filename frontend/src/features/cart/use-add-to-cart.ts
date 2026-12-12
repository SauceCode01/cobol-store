import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart } from "./api";

export function useAddToCart() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addToCart,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cart"] }),
  });
}
