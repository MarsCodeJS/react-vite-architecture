const getEnv = (key: string, fallback: string): string => {
  return (import.meta.env[key] as string | undefined) ?? fallback;
};

export const env = {
  appName: getEnv('VITE_APP_NAME', 'Schedule Life'),
  apiBaseUrl: getEnv('VITE_API_BASE_URL', '/api'),
};
