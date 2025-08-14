'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function UserFlow() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      title: "Connect Wallet",
      description: "Connect your Web3 wallet to become a member of DUV DAO and access governance features.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
        </svg>
      ),
      actionText: "Connect Now",
      actionLink: "/dashboard"
    },
    {
      id: 2,
      title: "Join Waitlist",
      description: "Sign up to receive test DUV tokens and claim your Genesis Member NFT reward.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
        </svg>
      ),
      actionText: "Join Now",
      actionLink: "#waitlist"
    },
    {
      id: 3,
      title: "Submit & Vote",
      description: "Create proposals for new game features or vote on existing ones to earn rewards.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      actionText: "Start Now",
      actionLink: "/dashboard"
    }
  ];

  const toggleStep = (stepId: number) => {
    if (expandedStep === stepId) {
      setExpandedStep(null);
    } else {
      setExpandedStep(stepId);
    }
  };

  return (
    <section id="user-flow" className="py-16 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-4">
            Get Started in 3 Simple Steps
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Follow this guide to join the DUV DAO community and start participating in governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step) => (
            <div 
              key={step.id}
              className={`
                bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 
                border-2 ${expandedStep === step.id ? 'border-blue-500 scale-105' : 'border-blue-100'}
              `}
            >
              <div 
                className="p-6 cursor-pointer"
                onClick={() => toggleStep(step.id)}
              >
                <div className="flex items-center mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                    {step.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                      <span className="flex items-center justify-center w-6 h-6 bg-blue-100 rounded-full text-blue-600 text-sm font-bold">
                        {step.id}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-slate-600 mb-4">{step.description}</p>
                
                <div className={`transition-all duration-300 overflow-hidden ${expandedStep === step.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="pt-4 border-t border-slate-100">
                    <Link href={step.actionLink}>
                      <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-3 px-6 rounded-xl text-base transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center gap-2">
                        {step.actionText}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </Link>
                    <button 
                      className="w-full text-blue-600 font-medium py-2 mt-2 hover:text-blue-800 transition-colors duration-200"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedStep(null);
                      }}
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            Need help getting started? <a href="/docs" className="text-blue-600 hover:text-blue-800 font-medium">Check our documentation</a>
          </p>
        </div>
      </div>
    </section>
  );
}