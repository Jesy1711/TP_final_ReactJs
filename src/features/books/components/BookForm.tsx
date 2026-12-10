import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { useCreateBook } from "../api/mutations";
import {
  BookInputSchema,
  GENRE_LABELS,
  GENRES,
  type Book,
  type BookInput,
} from "../api/schemas";
import { Button } from "@/shared/ui/button";


interface BookFormProps {
  onCreated: (book: Book) => void;
}

export function BookForm({ onCreated }: BookFormProps) {
  const createBook = useCreateBook();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<BookInput>({
    resolver: zodResolver(BookInputSchema),
    defaultValues: { genre: "roman" },
  });

  async function onSubmit(input: BookInput) {
    try {
      const created = await createBook.mutateAsync(input);
      onCreated(created);
    } catch (error) {
      if (error instanceof HttpError && error.code === "isbn_taken") {
        setError("isbn", { message: "Cet ISBN est déjà au catalogue" });
      } else {
        setError("root", {
          message: "L'enregistrement a échoué, réessayez.",
        });
      }
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="grid max-w-lg gap-4"
    >
      <Field
        label="Titre"
        error={errors.title?.message}
        {...register("title")}
      />

      <Field
        label="Auteur"
        error={errors.author?.message}
        {...register("author")}
      />

      <Field
        label="ISBN"
        inputMode="numeric"
        error={errors.isbn?.message}
        {...register("isbn")}
      />

      <Field
        label="Année"
        type="number"
        error={errors.year?.message}
        {...register("year", { valueAsNumber: true })}
      />

      <div className="grid gap-1.5">
        <label htmlFor="book-genre" className="text-sm font-medium">
          Genre
        </label>
        <select
          id="book-genre"
          className="rounded-md border px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
          {...register("genre")}
        >
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {GENRE_LABELS[genre]}
            </option>
          ))}
        </select>
        {errors.genre?.message && (
          <p className="text-xs text-red-600">{errors.genre.message}</p>
        )}
      </div>

      {errors.root?.message && (
        <p role="alert" className="text-sm text-red-600">
          {errors.root.message}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-fit rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isSubmitting ? "Enregistrement..." : "Ajouter"}
      </Button>
    </form>
  );
}