import synced from "./numbers.json"

/** Packages whose downloads `pnpm numbers:sync` adds up. */
export const NPM_PACKAGES = [
  "@rutujdhodapkar/react-wheel-picker",
  "@rutujdhodapkar/react-swipe-actions",
]

const X_FOLLOWERS = 4000

/** `numbers.json` is written by `pnpm numbers:sync`; edit it only through that. */
export const NUMBERS = {
  ...synced,
  xFollowers: X_FOLLOWERS,
}
