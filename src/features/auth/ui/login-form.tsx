import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useLogin } from '@/features/auth/application/use-login';
import { loginSchema } from '@/features/auth/model/auth-schema';
import { Button } from '@/shared/ui/button';

export const LoginForm = () => {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
      setErrorMessage(result.error.issues[0]?.message ?? 'Invalid credentials');
      return;
    }

    setErrorMessage(null);
    await loginMutation.mutateAsync(result.data);
    await navigate({ to: '/' });
  };

  return (
    <form className="flex w-full max-w-sm flex-col gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
      <div>
        <h1 className="text-xl font-semibold text-slate-900">Sign in</h1>
        <p className="mt-1 text-sm text-slate-500">Minimal auth scaffold for the app shell.</p>
      </div>

      <label className="flex flex-col gap-2 text-sm text-slate-700">
        <span>Email</span>
        <input
          className="rounded-md border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-slate-500"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label className="flex flex-col gap-2 text-sm text-slate-700">
        <span>Password</span>
        <input
          className="rounded-md border border-slate-300 px-3 py-2 outline-none ring-0 transition focus:border-slate-500"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      {errorMessage ? <p className="text-sm text-red-600">{errorMessage}</p> : null}

      <Button disabled={loginMutation.isPending} type="submit">
        {loginMutation.isPending ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  );
};
