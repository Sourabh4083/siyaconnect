import type { ScreenKey } from "@/content/en";
import type { Lang } from "@/i18n/config";

/**
 * Real proof: screenshots of the app and one customer's story.
 * Nothing here shows on the website until it is filled in. Never put invented content here.
 */

export type Screenshot = { src: string; width: number; height: number };

/**
 * A real screenshot replaces the sample drawing of that screen everywhere on the site.
 * Put the file in public/screens/ and hide customer names and phone numbers in it first. Example:
 *   campaigns: { src: "/screens/campaigns.png", width: 1280, height: 800 },
 */
export const screenshots: Partial<Record<ScreenKey, Screenshot>> = {};

export type CustomerStory = {
  /** The customer's own words, in each language. */
  quote: Record<Lang, string>;
  person: string;
  shop: string;
  city: string;
  /** Optional photo, in public/. */
  photo?: Screenshot;
};

/** Shown on the home page above the prices. Only with the customer's written permission. */
export const customerStory: CustomerStory | null = null;
