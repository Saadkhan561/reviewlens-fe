
"use client";

import { useState } from "react";
import {
    AlertCircle,
    ArrowRight,
    Loader2,
    RotateCcw,
} from "lucide-react";

interface ReviewInputProps {
    onAnalyze: (review: string) => Promise<void>;
    isLoading: boolean;
}

const MAX_CHARACTERS = 5000;

export default function ReviewInput({
    onAnalyze,
    isLoading,
}: ReviewInputProps) {
    const [review, setReview] = useState("");
    const [error, setError] = useState("");

    const handleClear = () => {
        setReview("");
        setError("");
    };

    const handleAnalyze = async () => {
        const trimmedReview = review.trim();

        if (!trimmedReview) {
            setError("Please enter a product review before analyzing.");
            return;
        }

        if (trimmedReview.length < 10) {
            setError("Please enter a longer review (at least 10 characters).");
            return;
        }

        setError("");
        await onAnalyze(trimmedReview);
    };

    return (
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-16">
            <div className="w-full max-w-3xl rounded-xl border border-[#E5E3DA] bg-white shadow-sm">
                <div className="border-b border-[#EEECE5] px-6 py-5">
                    <h3 className="text-lg font-semibold text-[#293B31]">
                        Analyze a product review
                    </h3>

                    <p className="mt-1 text-sm text-[#85867E]">
                        Enter the review text below to analyze its origin.
                    </p>
                </div>

                <div className="p-6">
                    <div className="mb-3 flex items-center justify-between">
                        <label
                            htmlFor="review"
                            className="text-sm font-medium text-[#46564A]"
                        >
                            Review text
                        </label>

                        <span className="text-xs text-[#92938A]">
                            {review.length} / {MAX_CHARACTERS}
                        </span>
                    </div>

                    <textarea
                        id="review"
                        value={review}
                        onChange={(e) => {
                            setReview(e.target.value.slice(0, MAX_CHARACTERS));
                            setError("");
                        }}
                        placeholder="Paste your product review here..."
                        rows={7}
                        disabled={isLoading}
                        className="w-full resize-y rounded-lg border border-[#E5E3DA] bg-[#FAFAF7] px-4 py-4 text-sm leading-7 text-[#293B31] placeholder:text-[#A1A198] transition focus:border-[#54765D] focus:ring-2 focus:ring-[#54765D]/10 disabled:opacity-60"
                    />

                    <div className="mt-3 min-h-5">
                        {error ? (
                            <p className="flex items-center gap-2 text-xs text-red-600">
                                <AlertCircle size={14} />
                                {error}
                            </p>
                        ) : (
                            <p className="text-xs text-[#92938A]">
                                Minimum 10 characters
                            </p>
                        )}
                    </div>

                    <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <button
                            type="button"
                            onClick={handleClear}
                            disabled={isLoading || !review}
                            className="flex items-center justify-center gap-2 rounded-lg border border-[#E5E3DA] px-5 py-3 text-sm font-medium text-[#69736B] transition hover:bg-[#F5F3ED] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <RotateCcw size={15} />
                            Clear Review
                        </button>

                        <button
                            type="button"
                            onClick={handleAnalyze}
                            disabled={isLoading || !review.trim()}
                            className="flex items-center justify-center gap-2 rounded-lg bg-[#244C3B] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#315D43] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 size={17} className="animate-spin" />
                                    Analyzing...
                                </>
                            ) : (
                                <>
                                    Analyze Review
                                    <ArrowRight size={17} />
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <p className="mt-4 max-w-3xl text-center text-xs text-[#92938A]">
                Reviews are analyzed using the ReviewLens machine learning model.
            </p>
        </section>
    );
}
