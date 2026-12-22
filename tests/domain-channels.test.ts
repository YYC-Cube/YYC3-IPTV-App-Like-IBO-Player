import { describe, expect, it } from "vitest";
import { CATEGORIES, CHANNELS } from "../src/data/channels";

describe("频道目录数据完整性", () => {
  it("分类包含全部与收藏且无重复", () => {
    expect(CATEGORIES[0]).toBe("Todos");
    expect(CATEGORIES[1]).toBe("Favoritos");
    expect(new Set(CATEGORIES).size).toBe(CATEGORIES.length);
  });

  it("频道 ID 唯一且字段完整", () => {
    expect(CHANNELS.length).toBeGreaterThan(0);
    expect(new Set(CHANNELS.map((c) => c.id)).size).toBe(CHANNELS.length);
    for (const c of CHANNELS) {
      expect(c.name.length).toBeGreaterThan(0);
      expect(["HD", "FHD", "4K", "SD"]).toContain(c.quality);
      expect(c.viewers).toBeGreaterThanOrEqual(0);
      expect(typeof c.isLive).toBe("boolean");
      expect(CATEGORIES.slice(2)).toContain(c.category);
    }
  });
});
