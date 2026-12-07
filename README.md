# Mindware Restaurant — Menu API

A public, read-only Next.js API that returns the restaurant menu with a photo and a recipe for every dish, protected by a per-IP rate limit.

## Run it

```bash
npm install
cp .env.example .env.local   # add your Unsplash key (optional)
npm run dev                  # http://localhost:3000/api/menus
```

For production: `npm run build && npm start`.

## Endpoints

| Request | Returns |
| --- | --- |
| `GET /api/menus` | All 12 dishes |
| `GET /api/menus?category=pasta` | One category: `pizza`, `steak`, `pasta`, `risotto`, `stew`, `salad`, `drink` |
| `GET /api/menus?search=Margherita%20Pizza` | Dishes whose name matches, with their recipes |

### Search by name

`search` finds dishes by English name, Korean name or id. It ignores case, spaces and punctuation, and matches part of a name:

- `?search=Margherita Pizza` → Margherita Pizza
- `?search=pasta` → all three pastas
- `?search=피자` → both pizzas
- `?search=pasta&category=pasta` → combine with `category` to narrow further

No match returns `200` with `"count": 0` and an empty `items` list. Search text over 100 characters returns `400`. In a URL, encode the space as `%20` (`?search=Margherita%20Pizza`).

Example item:

```json
{
  "id": "margherita-pizza",
  "name": "Margherita Pizza",
  "nameKo": "마르게리타 피자",
  "category": "pizza",
  "description": "The perfect blend of basil, mozzarella cheese, and tomato sauce",
  "price": 17000,
  "currency": "KRW",
  "priceText": "17,000 KRW",
  "image": {
    "url": "https://images.unsplash.com/photo-...",
    "thumbUrl": "https://images.unsplash.com/photo-...",
    "alt": "pizza on a wooden board",
    "source": "unsplash",
    "credit": { "photographer": "…", "photographerUrl": "…", "unsplashUrl": "…" }
  },
  "recipe": {
    "servings": 1,
    "prepMinutes": 20,
    "cookMinutes": 8,
    "difficulty": "medium",
    "ingredients": [{ "item": "Fresh mozzarella (fior di latte)", "amount": "100 g" }, "…"],
    "steps": ["Heat the oven with a pizza stone…", "…"],
    "tips": ["Add the basil after baking so it stays green and fragrant."]
  }
}
```

The response wraps the items: `{ "success": true, "restaurant": "Mindware Restaurant", "count": 12, "items": [...] }`. A search also echoes `"search"` back.

## Images

- **With `UNSPLASH_ACCESS_KEY`:** each dish is searched on Unsplash once and cached for 24 hours. Get a free key at <https://unsplash.com/developers> (New Application → Access Key). Demo keys allow 50 searches per hour, and 12 dishes with caching stays well under that.
- **Without a key** (or if Unsplash is down): a hand-picked Unsplash photo of each dish (`photo` in `lib/menu.ts`), with `"source": "curated"`. Every dish always has a real image.
- Unsplash's rules require crediting the photographer. Show `image.credit` wherever the photo appears (e.g. "Photo by {photographer} on Unsplash").
- To change a dish's fallback photo, set its `photo` to another Unsplash photo id (the part after `photo-` in an `images.unsplash.com` URL).

## Recipes

Every dish has a `recipe`: `servings`, `prepMinutes`, `cookMinutes`, `difficulty` (`easy`, `medium` or `hard`), `ingredients` (each an `item` and an `amount`), ordered `steps`, and optional `tips`. Recipes live in `lib/recipes.ts`, keyed by the dish `id`. A dish without a recipe returns `"recipe": null`.

## Rate limiting

Each IP gets **30 requests per 60 seconds** (change with `RATE_LIMIT_MAX` and `RATE_LIMIT_WINDOW_MS`). Every response carries `X-RateLimit-Limit`, `X-RateLimit-Remaining` and `X-RateLimit-Reset`. Over the limit, the API returns `429 Too Many Requests` with a `Retry-After` header.

The limiter keeps counts in memory, which is right for a single server (`next start`, a VPS, Docker). **On Vercel or other serverless hosts**, each instance has its own memory, so swap in a shared store such as Upstash Redis (`@upstash/ratelimit`) inside `lib/rate-limit.ts`.

The client IP comes from `x-forwarded-for`. That is reliable behind Vercel, Nginx or Cloudflare; on a bare server, clients could fake it.

## Files

```
app/api/menus/route.ts   GET handler: rate limit → filter/search → attach images and recipes
lib/menu.ts              Menu data (edit dishes and prices here)
lib/recipes.ts           Recipe for each dish, keyed by dish id
lib/images.ts            Unsplash search + cache + curated photo fallback
lib/rate-limit.ts        Sliding-window limiter + client IP
```
