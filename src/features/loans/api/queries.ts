import { queryOptions } from "@tanstack/react-query";
import { fetchUserLoans } from "./loans";

export const loanQueries = {
  all: () => ["loans"] as const,
  byUser: (userId: string) =>
    queryOptions({
      queryKey: [...loanQueries.all(), "user", userId],
      queryFn: () => fetchUserLoans(userId),
    }),
};