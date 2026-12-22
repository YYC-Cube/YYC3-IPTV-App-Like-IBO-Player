import { describe, expect, it } from "vitest";
import { parseM3U } from "../src/lib/m3uParser";

const playlist = [
  "#EXTM3U",
  '#EXTINF:-1 tvg-id="cnn.id" tvg-logo="https://img/cnn.png" group-title="Notícias",CNN HD 1080',
  "https://stream.example/cnn.m3u8",
  '#EXTINF:-1 tvg-id="sport.id" group-title="Esportes",ESPN 4K UHD',
  "https://stream.example/espn.m3u8",
  "#EXTINF:-1,Sem URL",
  "#EXTINF:-1,Comentario sem stream",
  "# outro comentário",
  '#EXTINF:-1,Local SD',
  "https://stream.example/local.m3u8",
].join("\n");

describe("parseM3U 播放列表解析", () => {
  const channels = parseM3U(playlist);

  it("解析元数据、ID、分组与顺序", () => {
    expect(channels).toHaveLength(3);
    expect(channels[0]).toMatchObject({
      id: "ch-0", name: "CNN HD 1080", tvgId: "cnn.id",
      logo: "https://img/cnn.png", group: "Notícias", isFavorite: false,
    });
    expect(channels[1].id).toBe("ch-1");
    expect(channels[1].group).toBe("Esportes");
  });

  it("根据名称与 URL 推断画质等级", () => {
    expect(channels[0].quality).toBe("FHD");
    expect(channels[1].quality).toBe("4K");
    expect(channels[2].quality).toBe("SD");
  });

  it("跳过无播放地址或指向注释的条目", () => {
    expect(channels.map((c) => c.name)).toEqual(["CNN HD 1080", "ESPN 4K UHD", "Local SD"]);
  });

  it("空内容返回空列表", () => {
    expect(parseM3U("")).toEqual([]);
  });
});
