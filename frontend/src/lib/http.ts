import { z } from "zod";

const errorSchema = z.object({ error: z.string() });

export async function request<S extends z.ZodType>(
  path: string,
  schema: S,
  init?: RequestInit,
): Promise<z.infer<S>> {
  const res = await fetch(path, { ...init, headers: { "content-type": "application/json" } }).catch(
    () => {
      throw new Error("Server unavailable");
    },
  );
  if (!res.ok) {
    const parsed = errorSchema.safeParse(await res.json().catch(() => null));
    throw new Error(parsed.success ? parsed.data.error : "Server unavailable");
  }
  return schema.parse(await res.json());
}
