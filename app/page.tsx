
"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ReviewInput from "@/components/ReviewInput";
import PredictionResult from "@/components/PredictionResult";

import { predictReview } from "@/services/prediction.service";
import type { PredictionResponse } from "@/types/prediction.types";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async (review: string) => {
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const prediction = await predictReview(review);
      setResult(prediction);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while analyzing the review."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />

      <ReviewInput
        onAnalyze={handleAnalyze}
        isLoading={isLoading}
      />

      {error && (
        <div className="mx-auto mb-12 max-w-6xl px-5">
          <div className="max-w-3xl rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        </div>
      )}

      {result && <PredictionResult result={result} />}

      <footer className="border-t border-[#E5E3DA] bg-white/50 px-5 py-7">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div>
            <p className="text-sm font-bold text-[#293B31]">
              ReviewLens
            </p>
            <p className="mt-1 text-xs text-[#92938A]">
              AI Review Detection System
            </p>
          </div>

          <p className="text-center text-xs text-[#85867E]">
            Master's Project · Classical Machine Learning
          </p>
        </div>
      </footer>
    </main>
  );
}
