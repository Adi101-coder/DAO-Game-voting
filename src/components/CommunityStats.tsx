'use client';

import { useState, useEffect } from 'react';


export default function CommunityStats() {
  const [counts, setCounts] = useState({
    members: 0,
    proposals: 0,
    tokensStaked: 0,
    gamesSupported: 0
  });

  const finalStats = {
    members: 12487,
    proposals: 1834,
    tokensStaked: 2.4,
    gamesSupported: 47
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const interval = 50; // Update every 50ms
    const steps = duration / interval;

    const increments = {
      members: finalStats.members / steps,
      proposals: finalStats.proposals / steps,
      tokensStaked: finalStats.tokensStaked / steps,
      gamesSupported: finalStats.gamesSupported / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      setCounts({
        members: Math.min(Math.floor(increments.members * currentStep), finalStats.members),
        proposals: Math.min(Math.floor(increments.proposals * currentStep), finalStats.proposals),
        tokensStaked: Math.min(Number((increments.tokensStaked * currentStep).toFixed(1)), finalStats.tokensStaked),
        gamesSupported: Math.min(Math.floor(increments.gamesSupported * currentStep), finalStats.gamesSupported)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setCounts(finalStats);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [finalStats.members, finalStats.proposals, finalStats.tokensStaked, finalStats.gamesSupported]);

  const stats = [
    {
      label: "Active Members",
      value: counts.members.toLocaleString(),
      icon: "👥",
      description: "Community members actively participating in governance"
    },
    {
      label: "Proposals Voted",
      value: counts.proposals.toLocaleString(),
      icon: "📊",
      description: "Community proposals successfully voted on"
    },
    {
      label: "DUV Tokens Staked",
      value: `${counts.tokensStaked}M`,
      icon: "🔒",
      description: "Total tokens staked by community members"
    },
    {
      label: "Games Supported",
      value: counts.gamesSupported.toString(),
      icon: "🎮",
      description: "Gaming projects funded through DAO governance"
    }
  ];

  return (
    <section id="community" className="py-20 bg-gradient-to-br from-blue-50 via-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6">
            Community in Numbers
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Our thriving community continues to grow, creating real impact in the gaming industry through collective decision-making.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-2">{stat.value}</div>
              <div className="text-lg font-bold text-blue-600 mb-3">{stat.label}</div>
              <p className="text-sm text-slate-600 leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Join Our Growing Community</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Be part of the most innovative gaming DAO where your voice matters. Connect with developers, gamers, and visionaries who are reshaping the gaming landscape.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="https://discord.com" target="_blank" rel="noopener noreferrer">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors duration-200">
                    Join Discord
                  </button>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <button className="bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold py-3 px-6 rounded-xl transition-colors duration-200">
                    Follow Twitter
                  </button>
                </a>
              </div>
            </div>
            <div className="text-center lg:text-right">
              <div className="inline-block bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-6">
                <div className="text-6xl mb-2">🚀</div>
                <div className="text-sm font-bold text-blue-800">Growing Daily</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
