'use client';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">DUV DAO Dashboard</h1>
        
        <div className="bg-blue-50 rounded-xl p-6 mb-8 border border-blue-100">
          <h2 className="text-xl font-bold text-blue-800 mb-2">Welcome to the DAO!</h2>
          <p className="text-slate-700">
            This is your dashboard where you can participate in governance, vote on proposals, and track your rewards.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Active Proposals</h3>
            <div className="text-3xl font-black text-blue-600">12</div>
            <p className="text-sm text-slate-600 mt-2">Proposals awaiting your vote</p>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Your Voting Power</h3>
            <div className="text-3xl font-black text-blue-600">1,250 DUV</div>
            <p className="text-sm text-slate-600 mt-2">Based on your token holdings</p>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Rewards Earned</h3>
            <div className="text-3xl font-black text-blue-600">320 DUV</div>
            <p className="text-sm text-slate-600 mt-2">From participation & voting</p>
          </div>
        </div>
        
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Proposals</h2>
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-300 transition-colors duration-200">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Proposal #{item}: New Game Feature</h3>
                    <p className="text-slate-600 mt-1">Add multiplayer support to the platform&apos;s flagship game</p>
                  </div>
                  <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">Active</div>
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <div className="text-sm text-slate-500">Ends in 3 days</div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200">
                    Cast Vote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center">
          <button 
            onClick={() => window.history.back()}
            className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold py-3 px-6 rounded-xl transition-colors duration-200"
          >
            Return to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}