import { afterEach, describe, expect, it, vi } from "vitest";
import { readMetaMetrics } from "@/lib/admin/marketing-metrics.server";
import { classifyLandingSource } from "@/lib/landing-metrics";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function enableMeta() {
  vi.stubEnv("META_ADS_ACCESS_TOKEN", "test-token");
  vi.stubEnv("META_ADS_ACCOUNT_ID", "act_123");
  vi.stubEnv("META_GRAPH_API_VERSION", "v24.0");
}

describe("marketing metrics", () => {
  it("keeps only recognized UTM sources and an anonymous other bucket", () => {
    expect(classifyLandingSource(" Instagram ")).toBe("instagram");
    expect(classifyLandingSource("custom-value")).toBe("other");
    expect(classifyLandingSource(null)).toBeNull();
  });

  it("returns an unconfigured state without querying Meta", async () => {
    vi.stubEnv("META_ADS_ACCESS_TOKEN", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await readMetaMetrics("2026-12-01", "2026-12-07")).toEqual({ status: "unconfigured" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reads campaign Insights through the fixed Graph origin and computes link metrics", async () => {
    enableMeta();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        Response.json({
          data: [],
          paging: { next: "https://example.invalid/never-follow", cursors: { after: "cursor" } },
        }),
      )
      .mockResolvedValueOnce(
        Response.json({
          data: [
            {
              campaign_id: "1",
              campaign_name: "Campanha",
              account_currency: "BRL",
              impressions: "100",
              inline_link_clicks: "5",
              spend: "20",
            },
          ],
        }),
      );
    vi.stubGlobal("fetch", fetchMock);
    const result = await readMetaMetrics("2026-12-01", "2026-12-07");
    expect(result).toMatchObject({ status: "ready", rows: [{ clicks: 5, ctr: 5, cpc: 4 }] });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const [url, options] = fetchMock.mock.calls[1]!;
    expect(url.origin).toBe("https://graph.facebook.com");
    expect(url.pathname).toBe("/v24.0/act_123/insights");
    expect(url.searchParams.get("after")).toBe("cursor");
    expect(url.search).not.toContain("test-token");
    expect(options.headers.Authorization).toBe("Bearer test-token");
  });

  it("withholds incomplete data when a later page fails", async () => {
    enableMeta();
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(
          Response.json({
            data: [],
            paging: { next: "https://graph.facebook.com/", cursors: { after: "cursor" } },
          }),
        )
        .mockResolvedValueOnce(new Response("forbidden", { status: 403 })),
    );
    expect(await readMetaMetrics("2026-12-01", "2026-12-07")).toEqual({ status: "unavailable" });
  });
});
