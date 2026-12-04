// Finds a relevant photo for each dish.
// - With UNSPLASH_ACCESS_KEY set: searches Unsplash and caches the result for 24 hours.
// - Without a key, or if Unsplash fails: returns the dish's hand-picked Unsplash photo
//   (`photo` in lib/menu.ts), so every dish always has a real image.

export interface MenuImage {
  url: string;
  thumbUrl: string;
  alt: string;
  source: "unsplash" | "curated";
  // Unsplash's guidelines require crediting the photographer and Unsplash.
  credit?: { photographer: string; photographerUrl: string; unsplashUrl: string };
}

const TTL_MS = 24 * 60 * 60 * 1000;
const UTM = "utm_source=mindware_menu_api&utm_medium=referral";
const cache = new Map<string, { image: MenuImage; expires: number }>();

function curated(photoId: string, label: string): MenuImage {
  const base = `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&q=80`;
  return {
    url: `${base}&w=1080&h=810`,
    thumbUrl: `${base}&w=400&h=300`,
    alt: label,
    source: "curated",
  };
}

async function searchUnsplash(query: string, label: string, key: string): Promise<MenuImage | null> {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape&content_filter=high`;
  const res = await fetch(url, {
    headers: { Authorization: `Client-ID ${key}`, "Accept-Version": "v1" },
    signal: AbortSignal.timeout(5000),
    next: { revalidate: 86400 },
  });
  if (!res.ok) return null;

  const data = await res.json();
  const photo = data?.results?.[0];
  if (!photo) return null;

  return {
    url: photo.urls.regular,
    thumbUrl: photo.urls.small,
    alt: photo.alt_description ?? label,
    source: "unsplash",
    credit: {
      photographer: photo.user.name,
      photographerUrl: `${photo.user.links.html}?${UTM}`,
      unsplashUrl: `https://unsplash.com/?${UTM}`,
    },
  };
}

export async function getImage(query: string, label: string, photoId: string): Promise<MenuImage> {
  const hit = cache.get(query);
  if (hit && hit.expires > Date.now()) return hit.image;

  const key = process.env.UNSPLASH_ACCESS_KEY;
  let image: MenuImage | null = null;
  if (key) {
    try {
      image = await searchUnsplash(query, label, key);
    } catch {
      image = null; // network error or timeout → fall back below
    }
  }

  // Only cache search results; retry the search next time after a fallback.
  if (image) cache.set(query, { image, expires: Date.now() + TTL_MS });
  return image ?? curated(photoId, label);
}
