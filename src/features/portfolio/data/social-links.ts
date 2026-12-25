import type { SocialProfile } from "@/features/portfolio/types/social-links"

/**
 * Keyed registry of social profiles — the single source of truth. Icons are
 * bound separately in `social-link-icons.tsx` (keyed by the same `SocialName`),
 * so adding a profile here forces the icon map to stay in sync at compile time.
 */
export const SOCIAL = {
  x: {
    title: "𝕏",
    handle: "@iamrutujdhodapkar",
    href: "https://x.com/iamrutujdhodapkar",
    sameAs: true,
  },
  github: {
    title: "GitHub",
    handle: "rutujdhodapkar",
    href: "https://github.com/rutujdhodapkar",
    sameAs: true,
  },
  linkedin: {
    title: "LinkedIn",
    handle: "rutujdhodapkar",
    href: "https://linkedin.com/in/rutujdhodapkar",
    sameAs: true,
  },
  // dailydotdev: {
  //   title: "daily.dev",
  //   handle: "@rutujdhodapkar",
  //   href: "https://app.daily.dev/rutujdhodapkar",
  //   sameAs: true,
  // },
  // discord: {
  //   title: "Discord",
  //   handle: "rutujdhodapkar",
  //   href: "https://discord.com/users/1186630645443739651",
  // },
  // youtube: {
  //   title: "YouTube",
  //   handle: "@rutujdhodapkar",
  //   href: "https://www.youtube.com/@rutujdhodapkar",
  //   sameAs: true,
  // },
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL

export type SocialLink = SocialProfile & { name: SocialName }

export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
