import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import React from "react";
import Page from "@/app/page";

const fetchMock = vi.fn();
const result = (state: string, trafficScore: number) => ({
  route: "Eko Bridge", trafficScore, state,
  vibe: { message: "Island Breeze", advice: "Smooth sailing.", emoji: "🌊" },
  tweets: [{ id: "1", handle: "@LagosDriver_1", content: "Free like bird", timestamp: "10:00", sentiment: "hopeful" }],
});
const check = () => fireEvent.click(screen.getByRole("button", { name: /check vibe/i }));

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => { cleanup(); vi.resetAllMocks(); });

describe("the page", () => {
  it("says that the score and the posts are made up", async () => {
    fetchMock.mockResolvedValueOnce(Response.json(result("clear", 10)));
    render(<Page />);
    check();
    expect(await screen.findByText("Island Breeze")).toBeTruthy();
    expect(screen.getAllByText(/simulated/i).length).toBeGreaterThan(1);
    expect(screen.queryByText(/live from the streets/i)).toBeNull();
  });

  it.each([["clear", 20, "green"], ["moderate", 50, "yellow"], ["heavy", 75, "orange"], ["standstill", 90, "red"]])(
    "draws %s traffic in one colour", async (state, score, colour) => {
      fetchMock.mockResolvedValueOnce(Response.json(result(state, score)));
      render(<Page />);
      check();
      const bar = await screen.findByTestId("score-bar");
      expect(bar.className).toContain(`bg-${colour}-500`);
      expect(screen.getByTestId("vibe-card").className).toContain(`border-${colour}-500`);
    });

  it.each([
    ["the server refuses", () => Promise.resolve(Response.json({ error: "Pick one of the listed roads." }, { status: 400 })), /listed roads/],
    ["the server breaks", () => Promise.resolve(new Response("<html>", { status: 500 })), /try again/i],
    ["there is no network", () => Promise.reject(new TypeError("offline")), /try again/i],
  ])("shows a message when %s", async (_name, reply, message) => {
    fetchMock.mockImplementationOnce(reply);
    render(<Page />);
    check();
    expect((await screen.findByRole("alert")).textContent).toMatch(message);
    expect(screen.queryByTestId("vibe-card")).toBeNull();
  });
});
