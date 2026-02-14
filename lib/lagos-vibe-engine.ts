// lib/lagos-vibe-engine.ts

export type TrafficState = "clear" | "moderate" | "heavy" | "standstill";

interface VibeResponse {
    message: string;
    advice: string;
    emoji: string;
}

const lagosTrafficDictionary: Record<string, Record<TrafficState, VibeResponse>> = {
    "Third Mainland Bridge": {
        clear: {
            message: "Owanbe Smooth",
            advice: "Drive like you stole the car, but watch out for LASTMA.",
            emoji: "🕺",
        },
        moderate: {
            message: "Go-Slow Small",
            advice: "Stay in the middle lane. The water view is nice, sha.",
            emoji: "🚕",
        },
        heavy: {
            message: "Bumper to Bumper",
            advice: "Buy Gala and Lacasera. You are sleeping here today.",
            emoji: "🌭",
        },
        standstill: {
            message: "Village People at Work",
            advice: "Turn off your engine. Start praying or crying.",
            emoji: "💀",
        },
    },
    "Lekki-Epe Expressway": {
        clear: {
            message: "Big Boy Cruising",
            advice: "Watch out for G-Wagon drivers without sense.",
            emoji: "💸",
        },
        moderate: {
            message: "Admiralty Headache",
            advice: "Toll gate line is forming. Prepare your tokens.",
            emoji: "🚧",
        },
        heavy: {
            message: "Chevron Chaos",
            advice: "Hope your AC is working. The sun will roast you.",
            emoji: "🔥",
        },
        standstill: {
            message: "Lekki Lockdown",
            advice: "Abandon ship. Take Okada if you value your life.",
            emoji: "🏍️",
        },
    },
    "Ikorodu Road": {
        clear: {
            message: "BRT Lane Temptation",
            advice: "Don't enter BRT lane oh! ₦70k fine is not beans.",
            emoji: "🚌",
        },
        moderate: {
            message: "Ojota Hustle",
            advice: "Hawkers are active. Buy plantain chips.",
            emoji: "🍌",
        },
        heavy: {
            message: "Container Wahala",
            advice: "Keep distance from trailers. They don't have brakes.",
            emoji: "🚛",
        },
        standstill: {
            message: "Total Gridlock",
            advice: "Just find a hotel in Maryland. Home is a myth.",
            emoji: "🏨",
        },
    },
    "Agege Motor Road": {
        clear: {
            message: "Guinness Run",
            advice: "Rare sight. Enjoy it before danfo ruins it.",
            emoji: "🍺",
        },
        moderate: {
            message: "Ikeja Along Madness",
            advice: "Hold your phone tight. Windows up.",
            emoji: "📱",
        },
        heavy: {
            message: "Oshodi Tussle",
            advice: "Conductors are fighting passengers. Standard procedure.",
            emoji: "🥊",
        },
        standstill: {
            message: "Cement Cemetery",
            advice: "The road has swallowed the cars. Accept your fate.",
            emoji: "🕳️",
        },
    },
    "Eko Bridge": {
        clear: {
            message: "Island Breeze",
            advice: "Smooth sailing to Balogun Market.",
            emoji: "🌊",
        },
        moderate: {
            message: "Costain Crawl",
            advice: "Watch the pothole near the stadium descent.",
            emoji: "⚠️",
        },
        heavy: {
            message: "Apongbon Bottleneck",
            advice: "Fire incidents or just bad driving? Nobody knows.",
            emoji: "🔥",
        },
        standstill: {
            message: "Ijora Olopa Trap",
            advice: "You are now part of the bridge infrastructure.",
            emoji: "🏗️",
        },
    },
};

export const getLagosVibe = (route: string, severity: number): VibeResponse => {
    // Normalize severity (0-100) to states
    let state: TrafficState = "clear";
    if (severity > 25) state = "moderate";
    if (severity > 60) state = "heavy";
    if (severity > 85) state = "standstill";

    const routeData = lagosTrafficDictionary[route] || lagosTrafficDictionary["Third Mainland Bridge"];
    return routeData[state];
};