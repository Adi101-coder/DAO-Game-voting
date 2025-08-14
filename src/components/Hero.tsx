'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isPulsing, setIsPulsing] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  
  // Create pulsing effect every few seconds to draw attention
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setIsPulsing(true);
      setTimeout(() => setIsPulsing(false), 1000);
    }, 5000);
    
    return () => clearInterval(pulseInterval);
  }, []);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setEmail('');
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };
  return (
    <div className="min-h-screen bg-white relative overflow-hidden">
      <picture className="absolute inset-0 w-full h-full z-10 md:z-0">
        <source media="(max-width: 900px)" srcSet="/DAO_mobile.png" />
        <source media="(min-width: 901px)" srcSet="/DAO_hero.png" />
        <img
          src="/DAO_hero.png"
          alt="DUV Game DAO Hero"
          className="w-full h-full object-top md:object-center"
        />
      </picture>

      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-blue-50/60 to-white/95 z-0 md:z-10" />
      <div className="absolute inset-0 md:hidden bg-gradient-to-b from-white via-white/80 to-transparent z-20 pointer-events-none" />

      {/* Decorative floating orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10 hidden md:block">
        <div className="absolute left-6 top-24 w-6 h-6 rounded-full bg-blue-200/70 blur-[1px] float-slow transition-transform duration-300 hover:scale-110" />
        <div className="absolute left-40 top-56 w-8 h-8 rounded-full bg-blue-300/70 blur-[1px] float-slower transition-transform duration-300 hover:scale-110" />
        <div className="absolute right-28 top-36 w-5 h-5 rounded-full bg-blue-300/60 blur-[0.5px] float-slow transition-transform duration-300 hover:scale-110" />
      </div>

      <div className="relative z-30 min-h-screen flex flex-col justify-between md:justify-center items-center md:items-start text-center md:text-left px-4 sm:px-8 md:pl-16 lg:pl-24 xl:pl-32 pt-24 sm:pt-28 md:pt-16 pb-8 sm:pb-10 md:pb-0">
        <div className="w-full max-w-5xl md:max-w-3xl mx-auto md:mx-0 space-y-6 sm:space-y-8 lg:space-y-10 fade-up">
          <div className="space-y-2 sm:space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-slate-900 tracking-tight leading-tight md:leading-tight">
              <span className="inline-block">GAME VOTING</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-400 gradient-shimmer mt-1 md:mt-2">
                DAO
              </span>
            </h1>
          </div>

          <p className="text-slate-700 text-base sm:text-lg md:text-2xl leading-relaxed font-medium max-w-4xl md:max-w-2xl px-0">
            Join the ultimate gaming DAO where <span className="text-blue-700 font-bold">players vote</span> on game features,
            <span className="text-blue-600 font-bold"> developers earn rewards</span>, and the community decides the future of gaming.
          </p>

          <div className="pt-2 sm:pt-4 lg:pt-6">
            <p className="text-slate-600 text-sm sm:text-base max-w-xl md:max-w-md px-0 mb-4 sm:mb-6">
              Shape the future of gaming through decentralized governance and community-driven decisions.
            </p>
          </div>
        </div>

        {/* Waitlist Sign-up Section */}
        <div className="w-full max-w-5xl md:max-w-3xl mx-auto md:mx-0 pt-4 sm:pt-6 lg:pt-8 mb-16 sm:mb-12 md:mb-0">
          <div className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-xl border border-blue-100 mb-6" id="waitlist">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
              {/* Waitlist Form Section */}
              <div className="flex-1">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 text-center sm:text-left">Join Testnet Waitlist</h3>
                <p className="text-slate-700 mb-4 text-center sm:text-left">Get free DUV test tokens and claim your Genesis Member reward!</p>
                
                {isSuccess ? (
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 font-medium text-center sm:text-left mx-auto sm:mx-0 max-w-md sm:max-w-none">
                    Success! You&apos;ve been added to the waitlist. Check your email for next steps.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mx-auto sm:mx-0 max-w-md sm:max-w-none">
                    <input
                      type="email"
                      value={email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                      className="flex-grow px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                    />
                    <div className="relative group">
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className={`
                          relative overflow-hidden bg-gradient-to-b from-blue-600 to-blue-700 
                          hover:from-blue-500 hover:to-blue-800 text-white font-bold py-3 px-6 sm:px-8 
                          rounded-xl transition-all duration-300 transform hover:scale-105 
                          shadow-lg disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap
                          ${isPulsing ? 'animate-pulse scale-105' : ''}
                        `}
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                      >
                        {/* Animated background effect */}
                        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-400/0 via-blue-400/30 to-blue-400/0 -translate-x-full animate-shimmer"></span>
                        
                        {/* Button content */}
                        <span className="relative flex items-center justify-center gap-2">
                          {isSubmitting ? (
                            <>
                              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              Joining...
                            </>
                          ) : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                              </svg>
                              Join Waitlist
                            </>
                          )}
                        </span>
                      </button>
                      
                      {/* Tooltip */}
                      {showTooltip && (
                        <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white text-xs py-1 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap z-50 animate-fade-in">
                          Get free DUV tokens now!
                          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-slate-900"></div>
                        </div>
                      )}
                    </div>
                  </form>
                )}
                
                <p className="text-xs text-slate-500 mt-3 text-center sm:text-left">By joining, you agree to receive updates about DUV DAO.</p>
              </div>
              
              {/* Rewards Section */}
              <div className="flex-1 bg-blue-50 rounded-2xl p-5 border border-blue-100">
                <div className="flex items-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h4 className="text-lg font-bold text-slate-900">Early Joiner Rewards</h4>
                </div>
                
                <ul className="space-y-3 mb-4">
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700"><span className="font-medium text-blue-700">Genesis NFT</span> - Exclusive for early members</span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700"><span className="font-medium text-blue-700">500 DUV Tokens</span> - Extra test tokens for early joiners</span>
                  </li>
                  <li className="flex items-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 mt-0.5 mr-2 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-700"><span className="font-medium text-blue-700">Priority Access</span> - First to test new features</span>
                  </li>
                </ul>
                
                <div className="bg-white rounded-xl p-3 border border-blue-100 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                  </svg>
                  <p className="text-sm text-slate-700"><span className="font-bold">Limited Time Offer!</span> Only the first 1,000 members receive all rewards.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
            <Link href="/dashboard">
              <button className="bg-gradient-to-b from-blue-600 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-black py-4 sm:py-5 px-8 sm:px-12 rounded-2xl text-base sm:text-lg md:text-xl transition-all duration-300 transform hover:scale-105 shadow-[0_10px_30px_-10px_rgba(29,78,216,0.6)] border border-blue-500/20 pulse-glow">
                Launch App
              </button>
            </Link>
            <a href="#features">
              <button className="bg-white hover:bg-slate-50 text-slate-900 font-bold py-4 sm:py-5 px-8 sm:px-12 rounded-2xl text-base sm:text-lg md:text-xl transition-all duration-300 transform hover:scale-105 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.1)] border-2 border-slate-200">
                Learn More
              </button>
            </a>
          </div>
          
          <div className="pt-6 border-t border-slate-200 mt-8">
            <p className="text-slate-500 text-xs sm:text-sm text-center md:text-left">
              Join <span className="text-blue-700 font-bold">10,000+</span> gamers already shaping the future
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
