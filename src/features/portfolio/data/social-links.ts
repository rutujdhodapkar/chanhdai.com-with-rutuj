import type { SocialProfile } from "@/features/portfolio/types/social-links"

export const SOCIAL = {
  x: {
    title: "𝕏",
    handle: "@rutujdhodapkar",
    href: "https://x.com/rutujdhodapkar",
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
} satisfies Record<string, SocialProfile>

export type SocialName = keyof typeof SOCIAL
export type SocialLink = SocialProfile & { name: SocialName }
export const SOCIAL_LINKS: SocialLink[] = (
  Object.entries(SOCIAL) as [SocialName, SocialProfile][]
).map(([name, profile]) => ({ name, ...profile }))
