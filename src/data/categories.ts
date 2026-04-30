import type { Category } from "../types/quiz";

export const categories: Category[] = [
  { id: "court-politics", title: "朝堂议政类", count: 4 },
  { id: "mulberry-reform", title: "改稻为桑类", count: 4 },
  { id: "relationships", title: "人际关系类", count: 4 },
  { id: "imperial-response", title: "皇权应对类", count: 4 },
  { id: "hairui-memorial", title: "海瑞上疏相关", count: 2 },
  { id: "crisis-response", title: "危机处理类", count: 4 },
  { id: "life-and-meaning", title: "生死与意义类", count: 3 },
];

export const categoryTitleToId = Object.fromEntries(
  categories.map((category) => [category.title, category.id]),
) as Record<string, Category["id"]>;
