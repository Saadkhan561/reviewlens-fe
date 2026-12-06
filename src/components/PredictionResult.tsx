
"use client";

import {
    Bot,
    UserRound,
    CheckCircle2,
    BrainCircuit,
    Layers3,
    ShieldCheck,
} from "lucide-react";

import type { PredictionResponse } from "@/types/prediction.types";

interface PredictionResultProps {
    result: PredictionResponse;
}

export default function PredictionResult({
    result,
}: PredictionResultProps) {
    const isAI = result.label === 1;

    const confidencePercentage = Math.round(
        result.confidence_score * 100
    );

    const theme = isAI
        ? {
            label: "AI-generated",
            description: "The model classified this review as AI-generated.",
            icon: Bot,
            color: "#B66B50",
            background: "#F7EAE4",
            border: "#EAD2C7",
        }
        : {
            label: "Human-written",
            description: "The model classified this review as human-written.",
            icon: UserRound,
            color: "#315D43",
            background: "#E8F0E9",
            border: "#D5E2D6",
        };

    const StatusIcon = theme.icon;

    return (
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-16">
            <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-[#E5E3DA] bg-white shadow-sm">

                <div className="flex items-center justify-between border-b border-[#EEECE5] px-6 py-5">
                    <div>
                        <h3 className="font-semibold text-[#293B31]">
                            Prediction Results
                        </h3>
                        <p className="mt-1 text-xs text-[#85867E]">
                            Machine learning analysis completed
                        </p>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#54765D]">
                        <CheckCircle2 size={15} />
                        Completed
                    </div>
                </div>

                <div className="space-y-8 p-6">

                    {/* Classification */}
                    <div
                        className="rounded-lg border p-6"
                        style={{
                            backgroundColor: theme.background,
                            borderColor: theme.border,
                        }}
                    >
                        <div className="flex items-center gap-4">
                            <div
                                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg"
                                style={{
                                    backgroundColor: "#FFFFFF",
                                    color: theme.color,
                                }}
                            >
                                <StatusIcon size={28} />
                            </div>

                            <div>
                                <p className="text-xs font-medium uppercase tracking-wider text-[#77786F]">
                                    Predicted Classification
                                </p>

                                <h4
                                    className="mt-1 text-2xl font-bold"
                                    style={{ color: theme.color }}
                                >
                                    {theme.label}
                                </h4>

                                <p className="mt-1 text-sm text-[#77786F]">
                                    {theme.description}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Confidence */}
                    <div>
                        <div className="mb-3 flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold text-[#293B31]">
                                    Prediction Confidence
                                </h4>

                                <p className="mt-1 text-xs text-[#85867E]">
                                    Estimated score for the predicted class
                                </p>
                            </div>

                            <span
                                className="text-2xl font-bold"
                                style={{ color: theme.color }}
                            >
                                {confidencePercentage}%
                            </span>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-[#EEECE5]">
                            <div
                                className="h-full rounded-full transition-all duration-700"
                                style={{
                                    width: `${confidencePercentage}%`,
                                    backgroundColor: theme.color,
                                }}
                            />
                        </div>

                        <div className="mt-2 flex justify-between text-xs text-[#92938A]">
                            <span>0%</span>
                            <span>100%</span>
                        </div>
                    </div>

                    {/* Model Details */}
                    {/* <div>
                        <div className="mb-4 flex items-center gap-2">
                            <BrainCircuit size={18} className="text-[#54765D]" />
                            <h4 className="font-semibold text-[#293B31]">
                                Model Information
                            </h4>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-lg border border-[#E5E3DA] bg-[#FAFAF7] p-4">
                                <div className="mb-3 flex items-center gap-2 text-[#85867E]">
                                    <BrainCircuit size={16} />
                                    <span className="text-xs">ML Model</span>
                                </div>

                                <p className="break-words text-sm font-semibold leading-6 text-[#293B31]">
                                    {result.model_name}
                                </p>
                            </div>

                            <div className="rounded-lg border border-[#E5E3DA] bg-[#FAFAF7] p-4">
                                <div className="mb-3 flex items-center gap-2 text-[#85867E]">
                                    <Layers3 size={16} />
                                    <span className="text-xs">Feature Extractor</span>
                                </div>

                                <p className="text-sm font-semibold text-[#293B31]">
                                    {result.feature_extractor}
                                </p>
                            </div>
                        </div>
                    </div> */}

                    {/* Disclaimer */}
                    <div className="flex items-start gap-3 border-t border-[#EEECE5] pt-5">
                        <ShieldCheck
                            size={18}
                            className="mt-0.5 shrink-0 text-[#54765D]"
                        />

                        <p className="text-xs leading-6 text-[#85867E]">
                            This result is generated using classical machine learning.
                            The confidence score represents the model's estimated
                            confidence in its predicted class and is not a guarantee
                            of authenticity.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
