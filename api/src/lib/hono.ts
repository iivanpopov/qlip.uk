import { createFactory } from "hono/factory"

interface HonoEnv {
  Bindings: Cloudflare.Env
}

export const hono = createFactory<HonoEnv>()
