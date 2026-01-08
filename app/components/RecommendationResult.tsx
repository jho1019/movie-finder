'use client';

import Image from 'next/image';

interface RecommendationResultProps {
    movie: {
        title: string;
        release_year: string;
        content: string;
    };
    onGoAgain: () => void;
}

export default function RecommendationResult({ movie, onGoAgain }: RecommendationResultProps) {
    const { title, release_year, content } = movie;

    // content parsing
    let description = content;
    if (content && content.includes('): ')) {
        const parts = content.split('): ');
        if (parts.length > 1) {
            description = parts.slice(1).join('): ');
        }
    }

    return (
        <div className="w-full max-w-lg text-center animate-fade-in">
            {/* Logo and Mascot */}
            <div className="mb-12">
                <div className="inline-block animate-float">
                    <Image
                        src="/popcorn.png"
                        alt="PopChoice Mascot"
                        width={160}
                        height={160}
                        className="mx-auto mb-4"
                        priority
                    />
                </div>
                <h1 className="text-5xl font-extrabold text-white tracking-tight">
                    PopChoice
                </h1>
            </div>

            {/* Movie Recommendation */}
            <div className="mb-12 space-y-6">
                <h2 className="text-3xl font-bold text-white leading-tight">
                    {title} ({release_year})
                </h2>

                <p className="text-xl text-[#cbd5e1] leading-relaxed max-w-md mx-auto">
                    {description}
                </p>
            </div>

            {/* Action Button */}
            <div>
                <button
                    onClick={onGoAgain}
                    className="w-full bg-[#4ade80] hover:bg-[#22c55e] text-[#0a1628] font-bold text-2xl py-5 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(74,222,128,0.4)] active:scale-[0.98]"
                >
                    Go Again
                </button>
            </div>
        </div>
    );
}
