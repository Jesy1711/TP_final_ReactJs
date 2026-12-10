import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useNavigate, useSearchParams } from "react-router";
import { HttpError } from "@/shared/api/http";
import { Field } from "@/shared/ui/Field";
import { Panel } from "@/shared/ui/Panel";
import { login } from "../api";
import { useAuthStore } from "../store";
import { Button } from "@/shared/ui/button";


interface LoginActionState {
  error: string | null;
  email: string;
}

function getSafeRedirect(raw: string | null): string {
  if (raw && raw.startsWith("/") && !raw.startsWith("//")) {
    return raw;
  }
  return "/catalogue";
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-fit rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
    >
      {pending ? "Connexion..." : "Se connecter"}
    </Button>
  );
}

export function LoginPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const setLogin = useAuthStore((s) => s.login);
  const redirect = getSafeRedirect(searchParams.get("redirect"));

  const [state, formAction] = useActionState<LoginActionState, FormData>(
    async (_prevState, formData) => {
      const email = String(formData.get("email") ?? "").trim();
      const password = String(formData.get("password") ?? "");

      try {
        const user = await login(email, password);
        setLogin(user);
        void navigate(redirect, { replace: true });
        return { error: null, email };
      } catch (error) {
        if (error instanceof HttpError && error.status === 401) {
          return { error: "E-mail ou mot de passe incorrect.", email };
        }
        return {
          error: "Erreur lors de la connexion. Réessayez.",
          email,
        };
      }
    },
    { error: null, email: "" },
  );

  return (
    <Panel title="Connexion">
      <form action={formAction} className="grid max-w-sm gap-4">
        <Field
          label="E-mail"
          name="email"
          type="email"
          required
          defaultValue={state.email}
          placeholder="lea@mediatheque.fr"
        />
        <Field
          label="Mot de passe"
          name="password"
          type="password"
          required
        />

        {state.error && (
          <p role="alert" className="text-sm text-red-600">
            {state.error}
          </p>
        )}

        <SubmitButton />
      </form>
    </Panel>
  );
}