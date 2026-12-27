import type { ToolSlug } from '../types/tools';
import { getToolBySlug } from '../data/tools';

const RECENT_TOOLS_KEY = 'marfani_text_studio_recent_tools';
const MAX_RECENT_TOOLS = 6;

export function getRecentToolSlugs(): ToolSlug[] {
  try {
    const raw = window.localStorage.getItem(RECENT_TOOLS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .filter((slug) => Boolean(getToolBySlug(slug)))
      .slice(0, MAX_RECENT_TOOLS) as ToolSlug[];
  } catch {
    return [];
  }
}

export function recordRecentTool(slug: ToolSlug): ToolSlug[] {
  try {
    const existing = getRecentToolSlugs().filter((item) => item !== slug);
    const updated = [slug, ...existing].slice(0, MAX_RECENT_TOOLS);
    window.localStorage.setItem(RECENT_TOOLS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('marfani-recent-updated', { detail: updated }));
    return updated;
  } catch {
    return [slug];
  }
}

export function clearRecentTools(): void {
  try {
    window.localStorage.removeItem(RECENT_TOOLS_KEY);
    window.dispatchEvent(new CustomEvent('marfani-recent-updated', { detail: [] }));
  } catch {
    // ignore storage errors
  }
}
