// app/api/traffic/route.ts

import { NextResponse } from "next/server";
import { getLagosVibe, trafficState, type TrafficState, type VibeResponse } from "@/lib/lagos-vibe-engine";

// --- Types ---
export interface Tweet {
    id: string;
    handle: string;
    content: string;
    timestamp: string;
    sentiment: "angry" | "neutral" | "hopeful";
}

export interface TrafficApiResponse {
    route: string;
    trafficScore: number; // 0 (good) to 100 (bad)
    state: TrafficState;
    vibe: VibeResponse;
    tweets: Tweet[];
}

// --- Mock Data Generator ---
const generateMockTweets = (route: string, state: TrafficState): Tweet[] => {
    const angryTweets = [
        `Who sent me to pass ${route} today? My village people are active!`,
        `I have been on this ${route} for 3 hours. I am now a landlord here.`,
        `LASTMA is just collecting money at the junction. No traffic control!`,
        `Avoid ${route} entirely! Trailer has fallen!`,
    ];
    const neutralTweets = [
        `Traffic on ${route} is moving small small.`,
        `Anyone know if ${route} is clear?`,
        `Just passed ${route}, it's 50/50.`,
    ];
    const happyTweets = [
        `${route} is free like bird! miracle!`,
        `Driving on ${route} without brake lights is a joy.`,
        `Zooming past ${route}. Lagos is sweet when there is no traffic.`,
    ];

    const [pool, sentiment] =
        state === "clear" ? [happyTweets, "hopeful" as const]
        : state === "moderate" ? [neutralTweets, "neutral" as const]
        : [angryTweets, "angry" as const];

    return Array.from({ length: 4 }).map((_, i) => ({
        id: `tw-${Date.now()}-${i}`,
        handle: `@LagosDriver_${Math.floor(Math.random() * 1000)}`,
        content: pool[Math.floor(Math.random() * pool.length)],
        timestamp: new Date().toLocaleTimeString(),
        sentiment,
    }));
};

export async function POST(req: Request) {
    const body = await req.json().catch(() => null);
    const route = body?.route;
    const randomSeverity = Math.floor(Math.random() * 101); // Made up, for demo purposes
    const state = trafficState(randomSeverity);
    const vibe = typeof route === "string" ? getLagosVibe(route, state) : undefined;
    if (!vibe) {
        return NextResponse.json({ error: "Pick one of the listed roads." }, { status: 400 });
    }

    // ---------------------------------------------------------
    // FIRECRAWL INTEGRATION POINT
    // To make this real:
    // 1. const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY });
    // 2. const scrapeResult = await app.scrapeUrl('https://x.com/search?q=' + encodeURIComponent(route + " traffic"));
    // 3. Analyze `scrapeResult.content` using an LLM to determine severity score.
    // ---------------------------------------------------------
    const response: TrafficApiResponse = {
        route,
        trafficScore: randomSeverity,
        state,
        vibe,
        tweets: generateMockTweets(route, state),
    };
    return NextResponse.json(response);
}
