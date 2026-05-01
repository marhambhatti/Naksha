import { buildPollinationsUrl } from "@/lib/prompt-builder";

// In-memory cache for generated images (production: use Redis)
const imageCache = new Map<string, { url: string; isMock?: boolean; timestamp: number }>();
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 hours

async function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

// Cleanup expired cache entries
function cleanupCache() {
  const now = Date.now();
  for (const [key, value] of imageCache.entries()) {
    if (now - value.timestamp > CACHE_TTL) {
      imageCache.delete(key);
    }
  }
}

// Generate a deterministic mock image URL based on prompt and seed
// Uses Unsplash architecture photos for realistic house previews
function generateMockImageUrl(prompt: string, seed: number, width: number, height: number): string {
  const architecturePhotos = [
    "1600596542815-ffad4c1539a9",
    "1600607687939-ce8a6c25118c",
    "1600585154526-990dced4db0d",
    "1600566753086-00f18fb6b3ea",
    "1600573472591-ee6c563aaec3",
    "1600047509807-ba8f99d2cdde",
    "1600585154340-be6161a56a0c",
    "1600607687939-ce8a6c25118c"
  ];

  const photoId = architecturePhotos[seed % architecturePhotos.length];
  return `https://images.unsplash.com/photo-${photoId}?w=${width}&h=${height}&fit=crop&q=80`;
}

// Timeout wrapper for fetch with abort
async function fetchWithTimeout(url: string, options: RequestInit, timeoutMs: number) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeout);
    return res;
  } catch (error) {
    clearTimeout(timeout);
    throw error;
  }
}

// Generate cache key from prompt and size
function generateCacheKey(prompt: string, seed: number, width: number, height: number): string {
  return `${prompt.substring(0, 50)}_${seed}_${width}x${height}`.toLowerCase().replace(/\s+/g, "_");
}

export async function generateWithRetry(prompt: string, seed: number, width: number, height: number) {
  // Check cache first
  const cacheKey = generateCacheKey(prompt, seed, width, height);
  const cached = imageCache.get(cacheKey);
  
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log("[CACHE] Image found in cache:", cacheKey);
    return { url: cached.url, isMock: cached.isMock || false };
  }

  // Cleanup expired entries periodically
  if (Math.random() > 0.9) cleanupCache();

  const url = buildPollinationsUrl(prompt, seed, width, height);

  // Try Pollinations API (primary - faster)
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      console.log(`[POLLINATIONS] Attempt ${attempt}/2 for image generation...`);
      const res = await fetchWithTimeout(url, { cache: "no-store" }, 20000);
      
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
      // Cache successful result
      imageCache.set(cacheKey, { url, timestamp: Date.now() });
      console.log("[POLLINATIONS] Success! Image cached.");
      
      return { url };
    } catch (error) {
      console.warn(`[POLLINATIONS] Attempt ${attempt} failed:`, error);
      if (attempt === 2) break;
      await sleep(1000); // Increased wait time
    }
  }

  // Try Hugging Face fallback (secondary - slower)
  const hfKey = process.env.HUGGINGFACE_API_KEY;
  if (hfKey) {
    try {
      console.log("[HUGGINGFACE] Attempting fallback generation...");
      const hfRes = await fetchWithTimeout(
        "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${hfKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ inputs: prompt })
        },
        45000
      );

      if (hfRes.ok) {
        const blob = await hfRes.blob();
        const arr = Buffer.from(await blob.arrayBuffer()).toString("base64");
        const dataUrl = `data:image/png;base64,${arr}`;
        
        // Cache HF result
        imageCache.set(cacheKey, { url: dataUrl, timestamp: Date.now() });
        console.log("[HUGGINGFACE] Success! Image cached.");
        
        return { url: dataUrl };
      }
    } catch (error) {
      console.warn("[HUGGINGFACE] Fallback failed:", error);
    }
  }

  // Fallback: Use mock image (demo mode)
  const mockUrl = generateMockImageUrl(prompt, seed, width, height);
  imageCache.set(cacheKey, { url: mockUrl, isMock: true, timestamp: Date.now() });
  console.warn("[MOCK] Using fallback image for demo purposes");
  
  return { url: mockUrl, isMock: true };
}
