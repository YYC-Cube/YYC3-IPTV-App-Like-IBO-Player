import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchPlaylist, parseM3U } from "../src/lib/m3uParser";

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

describe("fetchPlaylist 网络加载与 CORS 回退", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const okResponse = (body: string) => ({ ok: true, status: 200, text: async () => body });

  it("直连成功时解析 M3U 列表", async () => {
    const fetchMock = vi.fn().mockResolvedValue(okResponse(playlist));
    vi.stubGlobal("fetch", fetchMock);
    const channels = await fetchPlaylist("https://stream.example/list.m3u");
    expect(channels).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("直连 HTTP 失败时通过代理回退加载", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: false, status: 503, text: async () => "" })
      .mockResolvedValueOnce(okResponse(playlist));
    vi.stubGlobal("fetch", fetchMock);
    const channels = await fetchPlaylist("https://stream.example/list.m3u");
    expect(channels).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[1][0])).toContain("api.allorigins.win");
  });

  it("直连返回非 M3U 内容时触发代理回退", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(okResponse("<html>not a playlist</html>"))
      .mockResolvedValueOnce(okResponse(playlist));
    vi.stubGlobal("fetch", fetchMock);
    const channels = await fetchPlaylist("https://stream.example/list.m3u");
    expect(channels).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("代理返回 HTTP 错误时抛出异常", async () => {
    const fetchMock = vi.fn()
      .mockRejectedValueOnce(new Error("network down"))
      .mockResolvedValueOnce({ ok: false, status: 502, text: async () => "" });
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchPlaylist("https://stream.example/list.m3u")).rejects.toThrow("Proxy HTTP 502");
  });
});
