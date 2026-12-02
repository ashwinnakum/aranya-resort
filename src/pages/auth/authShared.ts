/** Shared helpers for the auth pages. */

export const FLUID = [0.32, 0.72, 0, 1] as const

/** Larger, calmer inputs than the shadcn default (h-8). */
export const INPUT_CLASS = "h-12 rounded-xl bg-card px-4 text-base md:text-base"
export const GROUP_CLASS = "h-12 rounded-xl bg-card"
export const SUBMIT_CLASS = "h-12 w-full rounded-full text-base font-semibold"

/**
 * Where to send the guest after signing in. Only same-site paths are allowed
 * ("/x" yes, "//evil.com" no), so the redirect param cannot leave the site.
 */
export function safeRedirect(param: string | null): string {
  if (param && param.startsWith("/") && !param.startsWith("//")) return param
  return "/account"
}

export const initialsOf = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
