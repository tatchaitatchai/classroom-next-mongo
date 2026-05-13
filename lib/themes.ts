export type ThemeKey =
  | "aurora"
  | "ocean"
  | "forest"
  | "sunset"
  | "midnight"
  | "boutique"
  | "nordic"
  | "cyber"
  | "sakura"
  | "royal";

export type LayoutVariant =
  | "sidebar"
  | "magazine"
  | "masonry"
  | "dashboard"
  | "kanban"
  | "luxury"
  | "nordic-grid"
  | "terminal"
  | "minimal"
  | "hero";

export interface ThemeMeta {
  key: ThemeKey;
  name: string;
  description: string;
  layout: LayoutVariant;
}

export const themes: Record<ThemeKey, ThemeMeta> = {
  aurora: {
    key: "aurora",
    name: "Aurora",
    description: "Purple & Pink — Sidebar layout",
    layout: "sidebar",
  },
  ocean: {
    key: "ocean",
    name: "Ocean",
    description: "Deep Blue Dark — Magazine layout",
    layout: "magazine",
  },
  forest: {
    key: "forest",
    name: "Forest",
    description: "Green & Amber — Masonry layout",
    layout: "masonry",
  },
  sunset: {
    key: "sunset",
    name: "Sunset",
    description: "Orange & Rose — Dashboard layout",
    layout: "dashboard",
  },
  midnight: {
    key: "midnight",
    name: "Midnight",
    description: "Dark Neon — Kanban layout",
    layout: "kanban",
  },
  boutique: {
    key: "boutique",
    name: "Boutique",
    description: "Rose & Gold — Luxury layout",
    layout: "luxury",
  },
  nordic: {
    key: "nordic",
    name: "Nordic",
    description: "Clean White — Nordic grid layout",
    layout: "nordic-grid",
  },
  cyber: {
    key: "cyber",
    name: "Cyber",
    description: "Dark Green — Terminal layout",
    layout: "terminal",
  },
  sakura: {
    key: "sakura",
    name: "Sakura",
    description: "Soft Pink — Minimal layout",
    layout: "minimal",
  },
  royal: {
    key: "royal",
    name: "Royal",
    description: "Indigo & Gold — Hero layout",
    layout: "hero",
  },
};
