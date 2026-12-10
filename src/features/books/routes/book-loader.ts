import type { QueryClient } from "@tanstack/react-query";
import { data, type LoaderFunctionArgs } from "react-router";
import { HttpError } from "@/shared/api/http";
import { bookQueries } from "../api/queries";

export function bookLoader(queryClient: QueryClient) {
  return async ({ params }: LoaderFunctionArgs) => {
    const bookId = params.bookId ?? "";
    try {
      await queryClient.ensureQueryData(bookQueries.detail(bookId));
      return null;
    } catch (error) {
      if (error instanceof HttpError && error.status === 404) {
        throw data("Ce livre n'existe pas.", { status: 404 });
      }
      throw error;
    }
  };
}