const requireEnv = (value: string | undefined, name: string): string => {
  if (!value) throw new Error(`Missing required environment variable: ${name}`)
  return value
}

export const API_URL = requireEnv(import.meta.env.VITE_API_URL, "VITE_API_URL")
export const TURNSTILE_SITE_KEY = requireEnv(
  import.meta.env.VITE_TURNSTILE_SITE_KEY,
  "VITE_TURNSTILE_SITE_KEY",
)
