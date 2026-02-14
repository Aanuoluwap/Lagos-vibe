// app/api/traffic/route.ts

import { NextRequest, NextResponse } from "next/server";
import { getLagosVibe } from "@/lib/lagos-vibe-engine";

// --- Types ---
interface Tweet {
    id: string;
    handle: string;
    content: string;
    timestamp: string;
    sentiment: "angry" | "neutral" | "hopeful";
}

interface TrafficApiResponse {
    route: string;
    trafficScore: number; // 0 (good) to 100 (bad)
    vibe: {
        message: string;
        advice: string;
        emoji: string;
    };
    tweets: Tweet[];
}

// --- Mock Data Generator ---
const generateMockTweets = (route: string, severity: number): Tweet[] => {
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

    let pool = neutralTweets;
    if (severity > 60) pool = angryTweets;
    if (severity < 30) pool = happyTweets;

    return Array.from({ length: 4 }).map((_, i) => ({
        id: `tw-${Date.now()}-${i}`,
        handle: `@LagosDriver_${Math.floor(Math.random() * 1000)}`,
        content: pool[Math.floor(Math.random() * pool.length)],
        timestamp: new Date().toLocaleTimeString(),
        sentiment: severity > 60 ? "angry" : severity < 30 ? "hopeful" : "neutral",
    }));
};

export async function POST(req: NextRequest) {
    try {
        const { route } = await req.json();

        // ---------------------------------------------------------
        // FIRECRAWL INTEGRATION POINT
        // To make this real:
        // 1. const app = new FirecrawlApp({ apiKey: process.env.FIRECRAWL_API_KEY });
        // 2. const scrapeResult = await app.scrapeUrl('https://x.com/search?q=' + encodeURIComponent(route + " traffic"));
        // 3. Analyze `scrapeResult.content` using an LLM to determine severity score.
        // ---------------------------------------------------------

        // Simulation Logic (Randomized for demo purposes)
        // In a real app, this score comes from the scraped data analysis
        const randomSeverity = Math.floor(Math.random() * 100);

        const vibe = getLagosVibe(route, randomSeverity);
        const tweets = generateMockTweets(route, randomSeverity);

        const response: TrafficApiResponse = {
            route,
            trafficScore: randomSeverity,
            vibe,
            tweets,
        };

        return NextResponse.json(response);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch traffic vibes" },
            { status: 500 }
        );
    }
}