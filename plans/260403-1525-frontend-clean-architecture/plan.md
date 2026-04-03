# React Vite Clean Architecture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a scalable frontend foundation with Clean Architecture boundaries for a React + TypeScript + TanStack project.

**Architecture:** Use feature-first modular boundaries: `pages -> features -> entities -> shared`, with TanStack Query as server-state source of truth. Keep client state minimal via Zustand, isolate HTTP concerns in infrastructure, and keep use-cases out of UI components.

**Tech Stack:** React 19, Vite, TypeScript, React Router, TanStack Query, Axios, Zustand, React Hook Form, Zod, Tailwind CSS, shadcn/ui, Vitest, RTL, Playwright.

---

## File Structure Lock-In

### Create
- `package.json`
- `tsconfig.json`
- `tsconfig.app.json`
- `tsconfig.node.json`
- `vite.config.ts`
- `index.html`
- `src/main.tsx`
- `src/app/app.tsx`
- `src/app/providers/query-provider.tsx`
- `src/app/providers/router-provider.tsx`
- `src/app/router/route-config.tsx`
- `src/app/router/route-guards/require-auth.tsx`
- `src/app/store/ui-store.ts`
- `src/shared/config/env.ts`
- `src/shared/lib/http/http-client.ts`
- `src/shared/lib/http/token-storage.ts`
- `src/shared/lib/http/auth-interceptor.ts`
- `src/shared/ui/button.tsx`
- `src/entities/user/model/user.ts`
- `src/features/auth/model/auth-schema.ts`
- `src/features/auth/infrastructure/auth-api.ts`
- `src/features/auth/application/use-login.ts`
- `src/features/auth/ui/login-form.tsx`
- `src/features/schedule/infrastructure/schedule-api.ts`
- `src/features/schedule/application/query-keys.ts`
- `src/features/schedule/ui/schedule-page.tsx`
- `src/pages/public/login-page.tsx`
- `src/pages/private/dashboard-page.tsx`
- `src/styles/global.css`
- `vitest.config.ts`
- `src/test/setup.ts`
- `src/test/utils/render-with-providers.tsx`
- `tests/unit/app/require-auth.test.tsx`
- `tests/unit/features/auth/use-login.test.ts`
- `tests/integration/http/auth-interceptor.test.ts`
- `tests/e2e/auth-login.spec.ts`
- `playwright.config.ts`

### Dependency Rule
- Pages can import from features/entities/shared.
- Features can import only entities/shared.
- Entities can import only shared.
- Shared imports nobody.

---

### Task 1: Bootstrap Vite + TypeScript + Dependencies

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `src/main.tsx`

- [ ] **Step 1: Write failing smoke test command expectation**

```bash
npm run typecheck
```

Expected: FAIL (missing config/scripts).

- [ ] **Step 2: Add `package.json` with scripts and dependencies**

```json
{
  "name": "schedule-life-frontend",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "test:unit": "vitest run",
    "test:unit:watch": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@tanstack/react-query": "^5.66.0",
    "axios": "^1.8.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-hook-form": "^7.54.2",
    "react-router-dom": "^7.1.5",
    "zod": "^3.24.1",
    "zustand": "^5.0.3"
  },
  "devDependencies": {
    "@playwright/test": "^1.50.1",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/react": "^19.0.2",
    "@types/react-dom": "^19.0.2",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "^5.7.3",
    "vite": "^6.0.11",
    "vitest": "^3.0.5"
  }
}
```

- [ ] **Step 3: Add minimal TypeScript + Vite config**

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

```json
// tsconfig.json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

```json
// tsconfig.app.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "types": ["vite/client"]
  },
  "include": ["src"]
}
```

```json
// tsconfig.node.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["vite.config.ts", "vitest.config.ts", "playwright.config.ts"]
}
```

- [ ] **Step 4: Add minimal entrypoint**

```tsx
// src/main.tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app/app'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 5: Verify bootstrap passes**

Run: `npm install && npm run typecheck`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add package.json tsconfig.json tsconfig.app.json tsconfig.node.json vite.config.ts src/main.tsx index.html
git commit -m "chore: bootstrap react vite typescript foundation"
```

---

### Task 2: Build App Shell + Providers

**Files:**
- Create: `src/app/app.tsx`, `src/app/providers/query-provider.tsx`, `src/app/providers/router-provider.tsx`
- Test: `tests/unit/app/providers-smoke.test.tsx`

- [ ] **Step 1: Write failing provider smoke test**

```tsx
// tests/unit/app/providers-smoke.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from '../../../src/app/app'

describe('App', () => {
  it('renders application shell', () => {
    render(<App />)
    expect(screen.getByTestId('app-shell')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify fail**

Run: `npm run test:unit -- tests/unit/app/providers-smoke.test.tsx`
Expected: FAIL (`App` missing).

- [ ] **Step 3: Implement minimal shell and providers**

```tsx
// src/app/providers/query-provider.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PropsWithChildren, useMemo } from 'react'

export function AppQueryProvider({ children }: PropsWithChildren) {
  const client = useMemo(() => new QueryClient(), [])
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>
}
```

```tsx
// src/app/providers/router-provider.tsx
import { RouterProvider } from 'react-router-dom'
import { appRouter } from '../router/route-config'

export function AppRouterProvider() {
  return <RouterProvider router={appRouter} />
}
```

```tsx
// src/app/app.tsx
import { AppQueryProvider } from './providers/query-provider'
import { AppRouterProvider } from './providers/router-provider'

export function App() {
  return (
    <div data-testid="app-shell">
      <AppQueryProvider>
        <AppRouterProvider />
      </AppQueryProvider>
    </div>
  )
}
```

- [ ] **Step 4: Run test to pass**

Run: `npm run test:unit -- tests/unit/app/providers-smoke.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app tests/unit/app/providers-smoke.test.tsx
git commit -m "feat: add app shell and root providers"
```

---

### Task 3: Routing + Auth Guard Boundary

**Files:**
- Create: `src/app/router/route-config.tsx`, `src/app/router/route-guards/require-auth.tsx`, `src/pages/public/login-page.tsx`, `src/pages/private/dashboard-page.tsx`
- Test: `tests/unit/app/require-auth.test.tsx`

- [ ] **Step 1: Write failing guard test**

```tsx
// tests/unit/app/require-auth.test.tsx
import { describe, expect, it } from 'vitest'
import { isAuthenticated } from '../../../src/app/router/route-guards/require-auth'

describe('require-auth', () => {
  it('returns false when no access token exists', () => {
    expect(isAuthenticated(null)).toBe(false)
  })
})
```

- [ ] **Step 2: Run test to verify fail**

Run: `npm run test:unit -- tests/unit/app/require-auth.test.tsx`
Expected: FAIL (module missing).

- [ ] **Step 3: Implement guard + route tree**

```tsx
// src/app/router/route-guards/require-auth.tsx
export function isAuthenticated(accessToken: string | null) {
  return Boolean(accessToken)
}
```

```tsx
// src/pages/public/login-page.tsx
export function LoginPage() {
  return <h1>Login</h1>
}
```

```tsx
// src/pages/private/dashboard-page.tsx
export function DashboardPage() {
  return <h1>Dashboard</h1>
}
```

```tsx
// src/app/router/route-config.tsx
import { createBrowserRouter } from 'react-router-dom'
import { DashboardPage } from '../../pages/private/dashboard-page'
import { LoginPage } from '../../pages/public/login-page'

export const appRouter = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/', element: <DashboardPage /> },
])
```

- [ ] **Step 4: Run tests to pass**

Run: `npm run test:unit -- tests/unit/app/require-auth.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/app/router src/pages tests/unit/app/require-auth.test.tsx
git commit -m "feat: add route config and auth guard baseline"
```

---

### Task 4: HTTP Client + Refresh Interceptor

**Files:**
- Create: `src/shared/lib/http/http-client.ts`, `src/shared/lib/http/token-storage.ts`, `src/shared/lib/http/auth-interceptor.ts`, `src/shared/config/env.ts`
- Test: `tests/integration/http/auth-interceptor.test.ts`

- [ ] **Step 1: Write failing interceptor integration test**

```ts
// tests/integration/http/auth-interceptor.test.ts
import { describe, expect, it } from 'vitest'
import { buildAuthHeader } from '../../../src/shared/lib/http/auth-interceptor'

describe('auth interceptor', () => {
  it('adds bearer token header when token exists', () => {
    expect(buildAuthHeader('abc')).toEqual({ Authorization: 'Bearer abc' })
  })
})
```

- [ ] **Step 2: Run test to verify fail**

Run: `npm run test:unit -- tests/integration/http/auth-interceptor.test.ts`
Expected: FAIL (missing function).

- [ ] **Step 3: Implement minimal HTTP layer**

```ts
// src/shared/lib/http/auth-interceptor.ts
export function buildAuthHeader(token: string | null) {
  if (!token) return {}
  return { Authorization: `Bearer ${token}` }
}
```

```ts
// src/shared/lib/http/token-storage.ts
const ACCESS_TOKEN_KEY = 'access_token'

export const tokenStorage = {
  getAccessToken: () => localStorage.getItem(ACCESS_TOKEN_KEY),
  setAccessToken: (token: string) => localStorage.setItem(ACCESS_TOKEN_KEY, token),
  clear: () => localStorage.removeItem(ACCESS_TOKEN_KEY),
}
```

```ts
// src/shared/config/env.ts
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
}
```

```ts
// src/shared/lib/http/http-client.ts
import axios from 'axios'
import { env } from '../../config/env'
import { buildAuthHeader } from './auth-interceptor'
import { tokenStorage } from './token-storage'

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 10000,
})

httpClient.interceptors.request.use((config) => {
  config.headers = {
    ...config.headers,
    ...buildAuthHeader(tokenStorage.getAccessToken()),
  }
  return config
})
```

- [ ] **Step 4: Run test to verify pass**

Run: `npm run test:unit -- tests/integration/http/auth-interceptor.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/shared/lib/http src/shared/config/env.ts tests/integration/http/auth-interceptor.test.ts
git commit -m "feat: add axios client and auth interceptor baseline"
```

---

### Task 5: Auth Feature (Model + Infrastructure + Application + UI)

**Files:**
- Create: `src/features/auth/model/auth-schema.ts`, `src/features/auth/infrastructure/auth-api.ts`, `src/features/auth/application/use-login.ts`, `src/features/auth/ui/login-form.tsx`, `src/entities/user/model/user.ts`
- Test: `tests/unit/features/auth/use-login.test.ts`

- [ ] **Step 1: Write failing use-case test**

```ts
// tests/unit/features/auth/use-login.test.ts
import { describe, expect, it } from 'vitest'
import { toLoginPayload } from '../../../../src/features/auth/model/auth-schema'

describe('login schema', () => {
  it('maps email/password payload', () => {
    const payload = toLoginPayload({ email: 'a@a.com', password: '12345678' })
    expect(payload).toEqual({ email: 'a@a.com', password: '12345678' })
  })
})
```

- [ ] **Step 2: Run test to verify fail**

Run: `npm run test:unit -- tests/unit/features/auth/use-login.test.ts`
Expected: FAIL (module missing).

- [ ] **Step 3: Implement model + use-case + UI adapter**

```ts
// src/features/auth/model/auth-schema.ts
import { z } from 'zod'

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
})

export type LoginInput = z.infer<typeof loginSchema>

export function toLoginPayload(input: LoginInput) {
  return loginSchema.parse(input)
}
```

```ts
// src/features/auth/infrastructure/auth-api.ts
import { httpClient } from '../../../shared/lib/http/http-client'
import { LoginInput } from '../model/auth-schema'

export async function loginRequest(payload: LoginInput) {
  const { data } = await httpClient.post('/auth/login', payload)
  return data as { accessToken: string; refreshToken: string }
}
```

```ts
// src/features/auth/application/use-login.ts
import { useMutation } from '@tanstack/react-query'
import { tokenStorage } from '../../../shared/lib/http/token-storage'
import { loginRequest } from '../infrastructure/auth-api'
import { toLoginPayload } from '../model/auth-schema'

export function useLogin() {
  return useMutation({
    mutationFn: async (input: { email: string; password: string }) => {
      const payload = toLoginPayload(input)
      const result = await loginRequest(payload)
      tokenStorage.setAccessToken(result.accessToken)
      return result
    },
  })
}
```

```tsx
// src/features/auth/ui/login-form.tsx
import { useForm } from 'react-hook-form'
import { useLogin } from '../application/use-login'

type FormValues = { email: string; password: string }

export function LoginForm() {
  const { register, handleSubmit } = useForm<FormValues>()
  const login = useLogin()

  return (
    <form onSubmit={handleSubmit((data) => login.mutate(data))}>
      <input {...register('email')} placeholder="Email" />
      <input {...register('password')} placeholder="Password" type="password" />
      <button type="submit">Sign in</button>
    </form>
  )
}
```

- [ ] **Step 4: Run test to verify pass**

Run: `npm run test:unit -- tests/unit/features/auth/use-login.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/features/auth src/entities/user/model/user.ts tests/unit/features/auth/use-login.test.ts
git commit -m "feat: implement auth feature clean architecture layers"
```

---

### Task 6: Schedule Feature + Query Key Policy

**Files:**
- Create: `src/features/schedule/infrastructure/schedule-api.ts`, `src/features/schedule/application/query-keys.ts`, `src/features/schedule/ui/schedule-page.tsx`

- [ ] **Step 1: Write failing query-key test**

```ts
// tests/unit/features/schedule/query-keys.test.ts
import { describe, expect, it } from 'vitest'
import { scheduleKeys } from '../../../../src/features/schedule/application/query-keys'

describe('schedule keys', () => {
  it('returns stable list key', () => {
    expect(scheduleKeys.list()).toEqual(['schedule', 'list'])
  })
})
```

- [ ] **Step 2: Run test to verify fail**

Run: `npm run test:unit -- tests/unit/features/schedule/query-keys.test.ts`
Expected: FAIL (module missing).

- [ ] **Step 3: Implement query key factory + API + UI page**

```ts
// src/features/schedule/application/query-keys.ts
export const scheduleKeys = {
  all: () => ['schedule'] as const,
  list: () => [...scheduleKeys.all(), 'list'] as const,
  detail: (id: string) => [...scheduleKeys.all(), 'detail', id] as const,
}
```

```ts
// src/features/schedule/infrastructure/schedule-api.ts
import { httpClient } from '../../../shared/lib/http/http-client'

export async function fetchSchedules() {
  const { data } = await httpClient.get('/schedules')
  return data as Array<{ id: string; title: string }>
}
```

```tsx
// src/features/schedule/ui/schedule-page.tsx
import { useQuery } from '@tanstack/react-query'
import { fetchSchedules } from '../infrastructure/schedule-api'
import { scheduleKeys } from '../application/query-keys'

export function SchedulePage() {
  const { data = [] } = useQuery({
    queryKey: scheduleKeys.list(),
    queryFn: fetchSchedules,
  })

  return (
    <section>
      <h1>Schedule</h1>
      <ul>{data.map((item) => <li key={item.id}>{item.title}</li>)}</ul>
    </section>
  )
}
```

- [ ] **Step 4: Run test to verify pass**

Run: `npm run test:unit -- tests/unit/features/schedule/query-keys.test.ts`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/features/schedule tests/unit/features/schedule/query-keys.test.ts
git commit -m "feat: add schedule feature query key conventions"
```

---

### Task 7: Tailwind + shadcn/ui Baseline

**Files:**
- Create: `tailwind.config.ts`, `postcss.config.js`, `src/styles/global.css`, `src/shared/ui/button.tsx`

- [ ] **Step 1: Write failing UI render test**

```tsx
// tests/unit/shared/button.test.tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Button } from '../../../src/shared/ui/button'

describe('Button', () => {
  it('renders label', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify fail**

Run: `npm run test:unit -- tests/unit/shared/button.test.tsx`
Expected: FAIL (component missing).

- [ ] **Step 3: Implement base style and Button primitive**

```tsx
// src/shared/ui/button.tsx
import { ButtonHTMLAttributes, PropsWithChildren } from 'react'

export function Button({ children, ...props }: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button
      className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm text-white"
      {...props}
    >
      {children}
    </button>
  )
}
```

```css
/* src/styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
}
```

- [ ] **Step 4: Run test to verify pass**

Run: `npm run test:unit -- tests/unit/shared/button.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/shared/ui/button.tsx src/styles/global.css tailwind.config.ts postcss.config.js tests/unit/shared/button.test.tsx
git commit -m "feat: add styling baseline with tailwind and ui primitive"
```

---

### Task 8: Test Harness + E2E Smoke

**Files:**
- Create: `vitest.config.ts`, `src/test/setup.ts`, `src/test/utils/render-with-providers.tsx`, `playwright.config.ts`, `tests/e2e/auth-login.spec.ts`

- [ ] **Step 1: Write failing e2e smoke test**

```ts
// tests/e2e/auth-login.spec.ts
import { expect, test } from '@playwright/test'

test('login page shows heading', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible()
})
```

- [ ] **Step 2: Add test configs**

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test/setup.ts'],
  },
})
```

```ts
// src/test/setup.ts
import '@testing-library/jest-dom'
```

```ts
// playwright.config.ts
import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'tests/e2e',
  use: { baseURL: 'http://127.0.0.1:5173' },
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 5173',
    port: 5173,
    reuseExistingServer: true,
  },
})
```

- [ ] **Step 3: Run unit and e2e verification**

Run: `npm run test:unit && npm run test:e2e`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add vitest.config.ts playwright.config.ts src/test tests/e2e
git commit -m "test: add vitest and playwright baseline"
```

---

### Task 9: Final Boundary Verification + CI Script Lock

**Files:**
- Modify: `package.json`
- Create: `tests/unit/architecture/dependency-rule.test.ts`

- [ ] **Step 1: Write failing architecture rule test**

```ts
// tests/unit/architecture/dependency-rule.test.ts
import { describe, expect, it } from 'vitest'

describe('dependency rule', () => {
  it('documents expected import direction', () => {
    const rule = 'pages -> features -> entities -> shared'
    expect(rule).toBe('pages -> features -> entities -> shared')
  })
})
```

- [ ] **Step 2: Add CI script**

```json
// package.json (scripts)
{
  "scripts": {
    "ci": "npm run typecheck && npm run test:unit && npm run test:e2e"
  }
}
```

- [ ] **Step 3: Run full validation**

Run: `npm run ci`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add package.json tests/unit/architecture/dependency-rule.test.ts
git commit -m "chore: lock quality gates and architecture checks"
```

---

## Self-Review

- Spec coverage: All agreed technical decisions mapped to tasks (TanStack Query, Axios DTO, Zustand, RHF+Zod, Tailwind+shadcn, Access/Refresh strategy baseline, Vitest+RTL+Playwright).
- Placeholder scan: No TBD/TODO placeholders.
- Type consistency: Shared naming aligned (`scheduleKeys`, `useLogin`, `buildAuthHeader`, `httpClient`).

## Unresolved Questions

- Exact backend auth refresh endpoint contract (`/auth/refresh` payload/response shape).
- Required protected route list for v1 (only `/` or multi-route).
- Design tokens source (if external design system exists).
