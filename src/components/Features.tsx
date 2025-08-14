'use client';

import Link from 'next/link';

export default function Features() {
  const features = [
    {
      icon: "🗳️",
      title: "Democratic Voting",
      description: "Vote on game features, updates, and community decisions with your DAO tokens. Every voice matters in shaping the future."
    },
    {
      icon: "🎮",
      title: "Game Development",
      description: "Developers submit proposals for new games and features. The community votes, and approved projects receive funding."
    },
    {
      icon: "💰",
      title: "Earn Rewards",
      description: "Active participants earn DUV tokens through voting, contributing, and helping grow the gaming ecosystem."
    },
    {
      icon: "🌐",
      title: "Decentralized Governance",
      description: "No single entity controls the DAO. All decisions are made collectively by the community through transparent voting."
    },
    {
      icon: "🚀",
      title: "Innovation Hub",
      description: "Support cutting-edge gaming projects and be part of revolutionary developments in the gaming industry."
    },
    {
      icon: "🤝",
      title: "Community First",
      description: "Connect with like-minded gamers, developers, and creators in a thriving ecosystem built for collaboration."
    }
  ];

  return (
    <section id="features" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6">
            Why Join DUV DAO?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Experience the future of gaming through decentralized governance, community-driven development, and shared ownership of the gaming ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-slate-100"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/docs#features">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
              Explore All Features
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
