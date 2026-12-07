// GET /api/menus            → all dishes with images and recipes
// GET /api/menus?category=pasta → only that category
// GET /api/menus?search=Margherita Pizza → dishes whose name matches (English or Korean)
import { NextRequest, NextResponse } from "next/server";
import { MENU, type Category } from "@/lib/menu";
import { getImage } from "@/lib/images";
import { RECIPES } from "@/lib/recipes";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic"; // rate limiting must run on every request

const CATEGORIES = new Set<Category>(["pizza", "steak", "pasta", "risotto", "stew", "salad", "drink"]);

const MAX_SEARCH_LENGTH = 100;

// Lowercase and drop spaces, hyphens and punctuation, so "margherita-pizza",
// "Margherita Pizza" and "margheritapizza" all match the same dish.
function normalize(text: string): string {
  return text.toLowerCase().replace(/[\s\p{P}]+/gu, "");
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function GET(req: NextRequest) {
  const rl = rateLimit(clientIp(req.headers));
  const rlHeaders = {
    "X-RateLimit-Limit": String(rl.limit),
    "X-RateLimit-Remaining": String(rl.remaining),
    "X-RateLimit-Reset": String(rl.resetSeconds),
  };

  if (!rl.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many requests. Please try again later.", retryAfterSeconds: rl.resetSeconds },
      { status: 429, headers: { ...CORS, ...rlHeaders, "Retry-After": String(rl.resetSeconds) } },
    );
  }

  const category = req.nextUrl.searchParams.get("category")?.toLowerCase();
  if (category && !CATEGORIES.has(category as Category)) {
    return NextResponse.json(
      { success: false, error: `Unknown category. Use one of: ${[...CATEGORIES].join(", ")}` },
      { status: 400, headers: { ...CORS, ...rlHeaders } },
    );
  }

  const search = req.nextUrl.searchParams.get("search")?.trim() ?? "";
  if (search.length > MAX_SEARCH_LENGTH) {
    return NextResponse.json(
      { success: false, error: `Search text must be at most ${MAX_SEARCH_LENGTH} characters.` },
      { status: 400, headers: { ...CORS, ...rlHeaders } },
    );
  }
  const term = normalize(search);

  const dishes = MENU.filter(
    (m) =>
      (!category || m.category === category) &&
      (!term || [m.name, m.nameKo, m.id].some((field) => normalize(field).includes(term))),
  );

  const items = await Promise.all(
    dishes.map(async ({ imageQuery, photo, ...dish }) => ({
      ...dish,
      currency: "KRW",
      priceText: `${dish.price.toLocaleString("en-US")} KRW`,
      image: await getImage(imageQuery, dish.name, photo),
      recipe: RECIPES[dish.id] ?? null,
    })),
  );

  return NextResponse.json(
    {
      success: true,
      restaurant: "Mindware Restaurant",
      ...(search && { search }),
      count: items.length,
      items,
    },
    { headers: { ...CORS, ...rlHeaders, "Cache-Control": "no-store" } },
  );
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}
