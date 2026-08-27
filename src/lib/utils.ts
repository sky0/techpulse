import type { Category } from "@/types";
import { CATEGORY_LABELS } from "@/types";

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatCategory(category: Category): string {
  return CATEGORY_LABELS[category];
}

export function slugify(text: string): string {
  return text.toLowerCase().replace(/\s+/g, "-");
}
