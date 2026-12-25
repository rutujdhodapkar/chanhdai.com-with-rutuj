import synced from "./numbers.json"

export const NPM_PACKAGES: string[] = [] // Add your published package names here to retain download tracking.

const X_FOLLOWERS = 0 // Filled by the existing numbers sync workflow when configured.

export const NUMBERS = {
  ...synced,
  xFollowers: X_FOLLOWERS,
}
