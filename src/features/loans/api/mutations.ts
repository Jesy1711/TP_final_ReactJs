import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bookQueries, type Book } from "@/features/books";
import { borrowBook, returnBook } from "./loans";
import { loanQueries } from "./queries";

export function useBorrowBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ bookId, userId }: { bookId: string; userId: string }) =>
      borrowBook(bookId, userId),

    onMutate: async ({ bookId, userId }) => {
      const detailKey = bookQueries.detail(bookId).queryKey;
      await queryClient.cancelQueries({ queryKey: detailKey });

      const previousBook = queryClient.getQueryData<Book>(detailKey);

      if (previousBook) {
        const due = new Date();
        due.setDate(due.getDate() + 21);

        queryClient.setQueryData<Book>(detailKey, {
          ...previousBook,
          borrowedBy: userId,
          dueDate: due.toISOString().slice(0, 10),
        });
      }

      return { previousBook };
    },

    onError: (_err, { bookId }, context) => {
      if (context?.previousBook) {
        queryClient.setQueryData(
          bookQueries.detail(bookId).queryKey,
          context.previousBook,
        );
      }
    },

    onSettled: (_data, _error, { bookId, userId }) => {
      void queryClient.invalidateQueries({ queryKey: bookQueries.all() });
      void queryClient.invalidateQueries({
        queryKey: bookQueries.detail(bookId).queryKey,
      });
      void queryClient.invalidateQueries({
        queryKey: loanQueries.byUser(userId).queryKey,
      });
    },
  });
}

export function useReturnBook(userId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (bookId: string) => returnBook(bookId),

    onSettled: (_data, _error, bookId) => {
      void queryClient.invalidateQueries({ queryKey: bookQueries.all() });
      void queryClient.invalidateQueries({
        queryKey: bookQueries.detail(bookId).queryKey,
      });
      void queryClient.invalidateQueries({
        queryKey: loanQueries.byUser(userId).queryKey,
      });
    },
  });
}