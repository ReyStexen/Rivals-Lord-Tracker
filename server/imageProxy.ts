import type { Express } from "express";

/**
 * Server-side image proxy for wiki avatar images.
 * Fetches images from static.wikia.nocookie.net and serves them to the client,
 * bypassing hotlink protection. Includes in-memory caching.
 */

const ALLOWED_HOST = "static.wikia.nocookie.net";
const cache = new Map<string, { data: Buffer; contentType: string; timestamp: number }>();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours
const MAX_CACHE_SIZE = 200; // max entries

export function registerImageProxy(app: Express) {
  app.get("/api/image-proxy", async (req, res) => {
    const url = req.query.url as string;
    if (!url) {
      res.status(400).json({ error: "Missing url parameter" });
      return;
    }

    try {
      const parsed = new URL(url);
      if (parsed.hostname !== ALLOWED_HOST) {
        res.status(403).json({ error: "Domain not allowed" });
        return;
      }
    } catch {
      res.status(400).json({ error: "Invalid URL" });
      return;
    }

    // Check cache
    const cached = cache.get(url);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      res.set("Content-Type", cached.contentType);
      res.set("Cache-Control", "public, max-age=86400");
      res.set("Access-Control-Allow-Origin", "*");
      res.send(cached.data);
      return;
    }

    try {
      const response = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        },
      });

      if (!response.ok) {
        res.status(response.status).json({ error: `Upstream returned ${response.status}` });
        return;
      }

      const contentType = response.headers.get("content-type") || "image/png";
      const buffer = Buffer.from(await response.arrayBuffer());

      // Evict oldest entries if cache is full
      if (cache.size >= MAX_CACHE_SIZE) {
      let oldestKey = "";
      let oldestTime = Infinity;
      const entries = Array.from(cache.entries());
      for (const [key, val] of entries) {
        if (val.timestamp < oldestTime) {
          oldestTime = val.timestamp;
          oldestKey = key;
        }
      }
      if (oldestKey) cache.delete(oldestKey);
      }

      // Store in cache
      cache.set(url, { data: buffer, contentType, timestamp: Date.now() });

      res.set("Content-Type", contentType);
      res.set("Cache-Control", "public, max-age=86400");
      res.set("Access-Control-Allow-Origin", "*");
      res.send(buffer);
    } catch (error) {
      console.error("[ImageProxy] Failed to fetch:", url, error);
      res.status(502).json({ error: "Failed to fetch image" });
    }
  });
}
