'use client';

import Link from 'next/link';

export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Connect Your Wallet",
      description: "Connect your Web3 wallet to join the DUV DAO ecosystem and start participating in governance.",
      icon: "🔗"
    },
    {
      step: "02", 
      title: "Acquire DUV Tokens",
      description: "Get DUV tokens through participation, contributions, or by purchasing them to gain voting power.",
      icon: "🪙"
    },
    {
      step: "03",
      title: "Vote on Proposals",
      description: "Review community proposals for new games, features, and governance changes. Cast your vote to shape the future.",
      icon: "🗳️"
    },
    {
      step: "04",
      title: "Earn Rewards",
      description: "Active participants earn rewards through voting, proposing, and contributing to the ecosystem's growth.",
      icon: "🎁"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Getting started with DUV DAO is simple. Follow these steps to become an active member of the gaming revolution.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-600 transform -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                {/* Step Circle */}
                <div className="relative mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg mb-6">
                  <span className="text-2xl">{step.icon}</span>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md">
                    <span className="text-xs font-bold text-blue-600">{step.step}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="bg-slate-50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </div>

                {/* Mobile connector line */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-6">
                    <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-blue-600"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 border border-blue-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to Get Started?</h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Join thousands of gamers who are already shaping the future of gaming through decentralized governance.
            </p>
            <Link href="/dashboard">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                Launch DUV DAO App
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
