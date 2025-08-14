'use client';

export default function Docs() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-12 text-white">
            <h1 className="text-4xl font-black mb-4">DUV DAO Documentation</h1>
            <p className="text-xl opacity-90 max-w-3xl">
              Learn how to participate in governance, submit proposals, and earn rewards in the DUV gaming ecosystem.
            </p>
          </div>
          
          {/* Content */}
          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Sidebar */}
              <div className="md:col-span-1">
                <div className="bg-slate-50 rounded-xl p-6 sticky top-24">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Contents</h3>
                  <ul className="space-y-3">
                    <li>
                      <a href="#getting-started" className="text-blue-600 hover:text-blue-800 font-medium">
                        Getting Started
                      </a>
                    </li>
                    <li>
                      <a href="#governance" className="text-blue-600 hover:text-blue-800 font-medium">
                        Governance Model
                      </a>
                    </li>
                    <li>
                      <a href="#voting" className="text-blue-600 hover:text-blue-800 font-medium">
                        Voting Mechanism
                      </a>
                    </li>
                    <li>
                      <a href="#rewards" className="text-blue-600 hover:text-blue-800 font-medium">
                        Rewards System
                      </a>
                    </li>
                    <li>
                      <a href="#proposals" className="text-blue-600 hover:text-blue-800 font-medium">
                        Creating Proposals
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="text-blue-600 hover:text-blue-800 font-medium">
                        FAQ
                      </a>
                    </li>
                  </ul>
                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <button 
                      onClick={() => window.history.back()}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200"
                    >
                      Back to Home
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Main Content */}
              <div className="md:col-span-2 space-y-12">
                <section id="getting-started">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Getting Started</h2>
                  <p className="text-slate-700 mb-4">
                    Welcome to DUV DAO, the decentralized autonomous organization focused on revolutionizing the gaming industry through community governance.
                  </p>
                  <p className="text-slate-700 mb-4">
                    To get started with DUV DAO, follow these simple steps:
                  </p>
                  <ol className="list-decimal pl-5 space-y-2 text-slate-700">
                    <li>Connect your Web3 wallet to the DUV platform</li>
                    <li>Acquire DUV tokens through participation or purchase</li>
                    <li>Start voting on active proposals</li>
                    <li>Earn rewards by contributing to the ecosystem</li>
                  </ol>
                </section>
                
                <section id="governance">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Governance Model</h2>
                  <p className="text-slate-700 mb-4">
                    DUV DAO operates on a token-weighted voting system where each DUV token represents voting power. The more tokens you hold or stake, the greater your influence on governance decisions.
                  </p>
                  <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                    <h4 className="text-lg font-bold text-blue-800 mb-2">Key Governance Principles</h4>
                    <ul className="list-disc pl-5 space-y-2 text-slate-700">
                      <li>Transparency in all decision-making processes</li>
                      <li>Community-first approach to platform development</li>
                      <li>Balanced representation across player and developer interests</li>
                      <li>Progressive decentralization of authority</li>
                    </ul>
                  </div>
                </section>
                
                <section id="voting">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Voting Mechanism</h2>
                  <p className="text-slate-700">
                    Detailed documentation about the voting mechanism will be available soon.
                  </p>
                </section>
                
                <section id="rewards">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Rewards System</h2>
                  <p className="text-slate-700">
                    Detailed documentation about the rewards system will be available soon.
                  </p>
                </section>
                
                <section id="proposals">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Creating Proposals</h2>
                  <p className="text-slate-700">
                    Detailed documentation about creating proposals will be available soon.
                  </p>
                </section>
                
                <section id="faq">
                  <h2 className="text-2xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">How do I earn DUV tokens?</h4>
                      <p className="text-slate-700">
                        You can earn DUV tokens by participating in governance, contributing to projects, referring new members, and through various community incentives.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">What types of proposals can be submitted?</h4>
                      <p className="text-slate-700">
                        Members can submit proposals related to game features, platform development, treasury allocation, governance changes, and community initiatives.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 mb-2">How are proposal outcomes determined?</h4>
                      <p className="text-slate-700">
                        Proposals require a minimum quorum to be valid and are passed by majority vote, with voting power weighted by token holdings.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}