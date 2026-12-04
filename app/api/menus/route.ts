// GET /api/menus            → all dishes with images and recipes
// GET /api/menus?category=pasta → only that category
import { NextRequest, NextResponse } from "next/server";
import { MENU, type Category } from "@/lib/menu";
import { getImage } from "@/lib/images";
import { RECIPES } from "@/lib/recipes";
import { rateLimit, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic"; // rate limiting must run on every request

const CATEGORIES = new Set<Category>(["pizza", "steak", "pasta", "risotto", "stew", "salad", "drink"]);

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

  const dishes = category ? MENU.filter((m) => m.category === category) : MENU;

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
    { success: true, restaurant: "Mindware Restaurant", count: items.length, items },
    { headers: { ...CORS, ...rlHeaders, "Cache-Control": "no-store" } },
  );
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}
