import { afterEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/traffic/route";
import { getLagosVibe, LAGOS_ROUTES, trafficState } from "@/lib/lagos-vibe-engine";

const ask = (body: string) => POST(new Request("http://localhost/api/traffic", { method: "POST", body }));
const askFor = async (route: string, random: number) => {
  vi.spyOn(Math, "random").mockReturnValue(random);
  return (await ask(JSON.stringify({ route }))).json();
};

afterEach(() => { vi.restoreAllMocks(); });

describe("trafficState", () => {
  it.each([[0, "clear"], [25, "clear"], [26, "moderate"], [60, "moderate"], [61, "heavy"], [85, "heavy"], [86, "standstill"], [100, "standstill"]])(
    "calls a score of %i %s", (score, state) => { expect(trafficState(score)).toBe(state); });
});

describe("getLagosVibe", () => {
  it("has its own words for every route", () => {
    const messages = LAGOS_ROUTES.map(route => getLagosVibe(route, "clear")?.message);
    expect(new Set(messages).size).toBe(5);
    expect(messages).not.toContain(undefined);
  });
});

describe("POST /api/traffic", () => {
  it("answers for a known route", async () => {
    const data = await askFor("Eko Bridge", 0.5);
    expect(data).toMatchObject({ route: "Eko Bridge", trafficScore: 50, state: "moderate", vibe: { message: "Costain Crawl" } });
    expect(data.tweets).toHaveLength(4);
  });

  it.each([[0.28, "neutral"], [0.1, "hopeful"], [0.7, "angry"], [0.95, "angry"]])(
    "gives posts that match the traffic at %f", async (random, sentiment) => {
      expect((await askFor("Eko Bridge", random)).tweets[0].sentiment).toBe(sentiment);
    });

  it.each([
    ["an unknown road", '{"route":"Ibadan Expressway"}'],
    ["a built-in name", '{"route":"constructor"}'],
    ["no road", "{}"],
    ["null", "null"],
    ["something that is not JSON", "hello"],
  ])("refuses %s", async (_name, body) => {
    const response = await ask(body);
    expect(response.status).toBe(400);
    expect((await response.json()).error).toBeTruthy();
  });
});
