import { useMutation, useQueryClient } from "@tanstack/react-query";
import { borrowBook, createBook, returnBook } from "./books";
import { bookQueries } from "./queries";
import type { Book, BookInput } from "./schemas";

export function useBorrowBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookId, userId }: { bookId: string; userId: string }) =>
      borrowBook(bookId, userId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: bookQueries.all() });
    },
  });
}

export function useReturnBook(userId: string) {
  const queryClient = useQueryClient();
  const queryKey = bookQueries.borrowedBy(userId).queryKey;

  return useMutation({
    mutationFn: (bookId: string) => returnBook(bookId),
    onMutate: async (bookId) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<Book[]>(queryKey);
      queryClient.setQueryData<Book[]>(queryKey, (old) =>
        old ? old.filter((b) => b.id !== bookId) : [],
      );
      return { previous };
    },
    onError: (_err, _bookId, context) => {
      if (context?.previous) {
        queryClient.setQueryData(queryKey, context.previous);
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: bookQueries.all() });
    },
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: BookInput) => createBook(input),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: bookQueries.all() });
    },
  });
}