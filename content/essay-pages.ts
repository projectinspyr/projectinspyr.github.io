/**
 * The essay competition's Guidelines and Awards pages.
 * Edited in /keystatic (Bulletin board); stored in data/essay-guidelines.json and data/essay-awards.json.
 */
import awards from "./data/essay-awards.json";
import guidelines from "./data/essay-guidelines.json";

export type EssaySection = {
  heading: string;
  style: "bullets" | "numbered" | "cards";
  body: string[];
  items: { lead: string; text: string }[];
  after: string[];
};

export type EssayPage = {
  meta: { title: string; description: string; ogTitle: string };
  eyebrow: string;
  title: string;
  sections: EssaySection[];
};

export const essayGuidelines = guidelines as EssayPage;
export const essayAwards = awards as EssayPage;
