'use client';

import { useState } from 'react';
import Image from 'next/image';
import RecommendationResult from './components/RecommendationResult';

interface Movie {
  title: string;
  release_year: string;
  content: string;
}

export default function Home() {
  const [formData, setFormData] = useState({
    favoriteMovie: '',
    moviePreference: '',
    movieTone: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [recommendedMovie, setRecommendedMovie] = useState<Movie | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success && data.data && data.data.length > 0) {
        console.log('Top match:', data.data[0]);
        setRecommendedMovie(data.data[0]);
      } else {
        console.error('Server error:', data.message);
      }
    } catch (error) {
      console.error('Failed to submit form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoAgain = () => {
    setRecommendedMovie(null);
    setFormData({
      favoriteMovie: '',
      moviePreference: '',
      movieTone: ''
    });
  };

  if (recommendedMovie) {
    return (
      <main className="min-h-screen flex items-center justify-center p-6">
        <RecommendationResult movie={recommendedMovie} onGoAgain={handleGoAgain} />
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo and Mascot */}
        <div className="text-center mb-12 animate-scale-in">
          <div className="inline-block animate-float">
            <Image
              src="/popcorn.png"
              alt="PopChoice Mascot"
              width={200}
              height={200}
              className="mx-auto mb-6"
              priority
            />
          </div>
          <h1 className="text-6xl font-bold text-white mb-2" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800 }}>
            PopChoice
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Question 1 */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.1s', opacity: 0 }}>
            <label htmlFor="favoriteMovie" className="block text-white text-lg font-medium mb-3">
              What's your favorite movie and why?
            </label>
            <textarea
              id="favoriteMovie"
              value={formData.favoriteMovie}
              onChange={(e) => setFormData({ ...formData, favoriteMovie: e.target.value })}
              placeholder="The Shawshank Redemption&#10;Because it taught me to never give up hope no matter how hard life gets"
              className="w-full px-6 py-5 bg-[#374566] text-[#cbd5e1] placeholder:text-[#94a3b8] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#4ade80] transition-all duration-300 resize-none font-medium"
              rows={4}
              style={{ fontFamily: 'Outfit, sans-serif' }}
            />
          </div>

          {/* Question 2 */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.2s', opacity: 0 }}>
            <label htmlFor="moviePreference" className="block text-white text-lg font-medium mb-3">
              Are you in the mood for something new or a classic?
            </label>
            <textarea
              id="moviePreference"
              value={formData.moviePreference}
              onChange={(e) => setFormData({ ...formData, moviePreference: e.target.value })}
              placeholder="I want to watch movies that were released after 1990"
              className="w-full px-6 py-5 bg-[#374566] text-[#cbd5e1] placeholder:text-[#94a3b8] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#4ade80] transition-all duration-300 resize-none font-medium"
              rows={3}
              style={{ fontFamily: 'Outfit, sans-serif' }}
            />
          </div>

          {/* Question 3 */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s', opacity: 0 }}>
            <label htmlFor="movieTone" className="block text-white text-lg font-medium mb-3">
              Do you wanna have fun or do you want something serious?
            </label>
            <textarea
              id="movieTone"
              value={formData.movieTone}
              onChange={(e) => setFormData({ ...formData, movieTone: e.target.value })}
              placeholder="I want to watch something stupid and fun"
              className="w-full px-6 py-5 bg-[#374566] text-[#cbd5e1] placeholder:text-[#94a3b8] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#4ade80] transition-all duration-300 resize-none font-medium"
              rows={3}
              style={{ fontFamily: 'Outfit, sans-serif' }}
            />
          </div>

          {/* Submit Button */}
          <div className="animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#4ade80] hover:bg-[#22c55e] text-[#0a1628] font-bold text-2xl py-5 rounded-2xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(74,222,128,0.4)] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700 }}
            >
              {isLoading ? 'Finding Movies...' : "Let's Go"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
