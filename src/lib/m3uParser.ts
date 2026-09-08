export interface M3UChannel {
  id: string;
  name: string;
  logo: string;
  group: string;
  url: string;
  tvgId: string;
  quality: "4K" | "FHD" | "HD" | "SD";
  isFavorite: boolean;
}

function detectQuality(name: string, url: string): M3UChannel["quality"] {
  const text = (name + url).toLowerCase();
  if (text.includes("4k") || text.includes("uhd")) return "4K";
  if (text.includes("fhd") || text.includes("1080")) return "FHD";
  if (text.includes("hd") || text.includes("720")) return "HD";
  return "SD";
}

export function parseM3U(content: string): M3UChannel[] {
  const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
  const channels: M3UChannel[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("#EXTINF:")) {
      const meta = line;
      const url = lines[i + 1] || "";
      i += 2;

      if (!url || url.startsWith("#")) continue;

      const nameMatch = meta.match(/,(.+)$/);
      const name = nameMatch ? nameMatch[1].trim() : "Canal";

      const logoMatch = meta.match(/tvg-logo="([^"]*)"/);
      const logo = logoMatch ? logoMatch[1] : "";

      const groupMatch = meta.match(/group-title="([^"]*)"/);
      const group = groupMatch ? groupMatch[1] : "Outros";

      const idMatch = meta.match(/tvg-id="([^"]*)"/);
      const tvgId = idMatch ? idMatch[1] : "";

      channels.push({
        id: `ch-${channels.length}`,
        name,
        logo,
        group,
        url,
        tvgId,
        quality: detectQuality(name, url),
        isFavorite: false,
      });
    } else {
      i++;
    }
  }

  return channels;
}

export async function fetchPlaylist(url: string): Promise<M3UChannel[]> {
  // Try direct fetch first
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    if (!text.includes("#EXTM3U")) throw new Error("Not a valid M3U");
    return parseM3U(text);
  } catch (err) {
    // CORS fallback via allorigins proxy
    const proxy = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`;
    const res = await fetch(proxy, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
    const text = await res.text();
    return parseM3U(text);
  }
}
