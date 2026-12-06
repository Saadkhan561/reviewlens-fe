
import { BrainCircuit, ShieldCheck, Activity } from "lucide-react";

const features = [
    {
        icon: BrainCircuit,
        title: "Classical Machine Learning",
    },
    {
        icon: ShieldCheck,
        title: "Review Classification",
    },
    {
        icon: Activity,
        title: "Confidence Analysis",
    },
];

export default function Hero() {
    return (
        <section id="about" className="px-5 pb-12 pt-16 sm:pt-20">
            <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
                <div className="mx-auto max-w-3xl">
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#54765D]">
                        Master's Research Project
                    </p>

                    <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#293B31] sm:text-5xl">
                        Understand what's behind a review.
                    </h2>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-[#77786F] sm:text-lg">
                        ReviewLens analyzes product reviews to identify whether
                        they are human-written or AI-generated using classical
                        machine learning techniques.
                    </p>
                </div>

                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-y border-[#E5E3DA] py-5">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="flex items-center gap-2.5"
                            >
                                <Icon size={18} className="text-[#54765D]" />

                                <span className="text-sm font-medium text-[#59685D]">
                                    {feature.title}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
