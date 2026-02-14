// app/page.tsx
"use client";

import React, { useState } from "react";
import { AlertTriangle, Car, MapPin, RefreshCcw, ThumbsDown, ThumbsUp, TrendingUp } from "lucide-react";

// --- Types (Mirrored from API) ---
interface Tweet {
  id: string;
  handle: string;
  content: string;
  timestamp: string;
  sentiment: "angry" | "neutral" | "hopeful";
}

interface TrafficData {
  route: string;
  trafficScore: number;
  vibe: {
    message: string;
    advice: string;
    emoji: string;
  };
  tweets: Tweet[];
}

const LAGOS_ROUTES = [
  "Third Mainland Bridge",
  "Lekki-Epe Expressway",
  "Ikorodu Road",
  "Agege Motor Road",
  "Eko Bridge",
];

export default function LagosCommuterVibeCheck() {
  const [selectedRoute, setSelectedRoute] = useState(LAGOS_ROUTES[0]);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<TrafficData | null>(null);

  const checkVibe = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/traffic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ route: selectedRoute }),
      });
      const result = await res.json();
      setData(result);
    } catch (error) {
      console.error("Traffic checks failed. NEPA took light.", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch on mount or button click driven? 
  // Let's make it user-driven for interactivity.

  return (
    <main className="min-h-screen bg-neutral-900 text-yellow-400 font-sans selection:bg-yellow-400 selection:text-black">
      {/* --- HEADER --- */}
      <header className="border-b-4 border-yellow-400 bg-black p-6 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic">
              Lagos Commuter <span className="text-white">Vibe Check</span>
            </h1>
            <p className="text-sm md:text-base text-gray-400 mt-1">
              Know before you go. Don't perish on the road.
            </p>
          </div>
          <Car className="w-10 h-10 md:w-16 md:h-16 text-yellow-400 animate-pulse" />
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-4 md:p-6 grid gap-8">

        {/* --- CONTROLS --- */}
        <section className="bg-neutral-800 border border-yellow-400/20 p-6 rounded-xl shadow-[8px_8px_0px_0px_rgba(250,204,21,1)]">
          <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 font-bold">
            Select Your Axis of Suffering
          </label>
          <div className="flex flex-col md:flex-row gap-4">
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value)}
              className="flex-1 bg-black text-white p-4 rounded-lg border-2 border-yellow-400 focus:outline-none focus:ring-4 focus:ring-yellow-400/50 appearance-none font-bold text-lg"
            >
              {LAGOS_ROUTES.map((route) => (
                <option key={route} value={route}>
                  {route}
                </option>
              ))}
            </select>
            <button
              onClick={checkVibe}
              disabled={loading}
              className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-black uppercase tracking-wider hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed transition-transform active:scale-95 flex items-center justify-center gap-2"
            >
              {loading ? (
                <RefreshCcw className="animate-spin w-5 h-5" />
              ) : (
                <TrendingUp className="w-5 h-5" />
              )}
              {loading ? "Asking Conductors..." : "Check Vibe"}
            </button>
          </div>
        </section>

        {/* --- RESULTS AREA --- */}
        {data && (
          <div className="grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">

            {/* 1. VIBE CARD */}
            <div className={`p-6 rounded-xl border-4 ${data.trafficScore > 75 ? 'border-red-500 bg-red-950/30' : data.trafficScore > 40 ? 'border-yellow-500 bg-yellow-950/30' : 'border-green-500 bg-green-950/30'}`}>
              <div className="flex items-start justify-between mb-4">
                <span className="text-xs font-mono uppercase bg-black px-2 py-1 rounded text-white border border-white/20">
                  Vibe Score: {data.trafficScore}/100
                </span>
                <span className="text-4xl">{data.vibe.emoji}</span>
              </div>
              <h2 className="text-3xl font-black uppercase mb-2 leading-none">
                {data.vibe.message}
              </h2>
              <div className="h-1 w-full bg-black/50 rounded-full overflow-hidden mb-4">
                <div
                  className={`h-full ${data.trafficScore > 75 ? 'bg-red-500' : 'bg-green-500'}`}
                  style={{ width: `${data.trafficScore}%` }}
                />
              </div>
              <p className="text-lg font-medium text-white/90 italic">
                "{data.vibe.advice}"
              </p>
            </div>

            {/* 2. LIVE FEED (TWEETS) */}
            <div className="bg-neutral-800 p-6 rounded-xl border border-neutral-700 h-[300px] overflow-y-auto">
              <h3 className="flex items-center gap-2 text-sm font-bold uppercase text-gray-400 mb-4 sticky top-0 bg-neutral-800 pb-2 border-b border-neutral-700">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Live from the Streets
              </h3>
              <div className="space-y-4">
                {data.tweets.map((tweet) => (
                  <div key={tweet.id} className="border-l-2 border-yellow-400 pl-4 py-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-yellow-400/70 font-bold">{tweet.handle}</span>
                      <span className="text-[10px] text-gray-500">{tweet.timestamp}</span>
                    </div>
                    <p className="text-sm text-gray-200 leading-snug">{tweet.content}</p>
                    <div className="mt-2 flex gap-2">
                      {tweet.sentiment === 'angry' && <ThumbsDown className="w-3 h-3 text-red-400" />}
                      {tweet.sentiment === 'hopeful' && <ThumbsUp className="w-3 h-3 text-green-400" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* --- EMPTY STATE --- */}
        {!data && !loading && (
          <div className="text-center py-20 opacity-50 border-2 border-dashed border-neutral-700 rounded-xl">
            <MapPin className="w-12 h-12 mx-auto mb-4 text-neutral-600" />
            <p className="text-xl font-bold">Select a route to check the wahala level.</p>
          </div>
        )}

      </div>
    </main>
  );
}