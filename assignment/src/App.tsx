import React, { useState } from 'react';
import type { Asset } from './types';
import { AssetDetailDrawer } from './components/assets/AssetDetailDrawer';
import './index.css';

// Mock asset data
const MOCK_ASSETS: Asset[] = [
  {
    id: 'RWA-001',
    name: 'Prime Manhattan Commercial',
    type: 'Commercial Real Estate',
    location: 'New York, USA',
    targetApy: 12.5,
    occupancy: 95,
    fundingProgress: 85,
    minParticipationAmount: 5000,
    riskLevel: 'Medium',
    memo: 'A Grade-A commercial property in the heart of Manhattan with stable long-term corporate tenants and consistent cash flow.',
    status: 'Open'
  },
  {
    id: 'RWA-002',
    name: 'Sunset Green Energy Farm',
    type: 'Renewable Infrastructure',
    location: 'Texas, USA',
    targetApy: 8.2,
    occupancy: 100,
    fundingProgress: 100,
    minParticipationAmount: 1000,
    riskLevel: 'Low',
    memo: 'Fully operational solar farm with government-backed utility contracts guaranteeing fixed revenue for 15 years.',
    status: 'Closed'
  },
  {
    id: 'RWA-003',
    name: 'Miami Beachfront Resort',
    type: 'Hospitality',
    location: 'Miami, USA',
    targetApy: 15.0,
    occupancy: 82,
    fundingProgress: 45,
    minParticipationAmount: 10000,
    riskLevel: 'High',
    memo: 'Luxury boutique resort in development phase. High potential yield upon completion and stabilization of operations.',
    status: 'Presale'
  }
];

function App() {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const openDrawer = (asset: Asset) => {
    setSelectedAsset(asset);
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    setDrawerOpen(false);
    setTimeout(() => setSelectedAsset(null), 300); // clear after animation
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 font-sans p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">VaultX Protocol</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Discover and invest in premium Real World Assets (RWA).</p>
        </header>

        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Featured Assets</h2>
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400 cursor-pointer">View All →</span>
          </div>

          {/* Asset Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_ASSETS.map((asset) => (
              <div 
                key={asset.id} 
                onClick={() => openDrawer(asset)}
                className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-xl border border-slate-100 dark:border-slate-700 cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 text-xs font-bold rounded-md ${
                    asset.status === 'Open' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' :
                    asset.status === 'Presale' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400' :
                    'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                  }`}>
                    {asset.status}
                  </span>
                  <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded">
                    {asset.targetApy}% APY
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-1">{asset.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{asset.type} • {asset.location}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500 dark:text-slate-400">Funding</span>
                    <span className="font-semibold">{asset.fundingProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${asset.fundingProgress}%` }}
                    ></div>
                  </div>
                </div>
                
                <button 
                  className="w-full mt-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                >
                  View Investment Details
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Backend API Dashboard Section */}
        <section className="mt-12 bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
          <div className="mb-6 border-b border-slate-200 dark:border-slate-700 pb-4">
            <h2 className="text-2xl font-bold">Backend API Dashboard</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Interact with the available endpoints from the VaultX Node.js server.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Endpoint 1: Root */}
            <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 font-mono text-xs px-2 py-1 rounded font-bold">GET</span>
                  <span className="font-mono text-sm font-semibold">/</span>
                </div>
                <button 
                  onClick={async (e) => {
                    const btn = e.currentTarget;
                    const pre = btn.parentElement?.nextElementSibling as HTMLPreElement;
                    btn.textContent = 'Fetching...';
                    try {
                      const res = await fetch('http://localhost:5000/');
                      const data = await res.json();
                      pre.textContent = JSON.stringify(data, null, 2);
                      pre.className = "mt-4 bg-slate-900 text-green-400 p-4 rounded-lg text-xs font-mono overflow-auto";
                    } catch (error: any) {
                      pre.textContent = 'Error: ' + error.message;
                      pre.className = "mt-4 bg-slate-900 text-red-400 p-4 rounded-lg text-xs font-mono overflow-auto";
                    }
                    btn.textContent = 'Test Endpoint';
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-sm font-medium rounded transition-colors"
                >
                  Test Endpoint
                </button>
              </div>
              <pre className="mt-4 bg-slate-100 dark:bg-slate-900 text-slate-500 p-4 rounded-lg text-xs font-mono overflow-auto hidden empty:hidden">
                Click test to view response...
              </pre>
            </div>

            {/* Endpoint 2: Status */}
            <div className="border border-slate-200 dark:border-slate-700 rounded-xl p-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 font-mono text-xs px-2 py-1 rounded font-bold">GET</span>
                  <span className="font-mono text-sm font-semibold">/api/status</span>
                </div>
                <button 
                  onClick={async (e) => {
                    const btn = e.currentTarget;
                    const pre = btn.parentElement?.nextElementSibling as HTMLPreElement;
                    btn.textContent = 'Fetching...';
                    try {
                      const res = await fetch('http://localhost:5000/api/status');
                      const data = await res.json();
                      pre.textContent = JSON.stringify(data, null, 2);
                      pre.className = "mt-4 bg-slate-900 text-green-400 p-4 rounded-lg text-xs font-mono overflow-auto";
                    } catch (error: any) {
                      pre.textContent = 'Error: ' + error.message;
                      pre.className = "mt-4 bg-slate-900 text-red-400 p-4 rounded-lg text-xs font-mono overflow-auto";
                    }
                    btn.textContent = 'Test Endpoint';
                  }}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-sm font-medium rounded transition-colors"
                >
                  Test Endpoint
                </button>
              </div>
              <pre className="mt-4 bg-slate-100 dark:bg-slate-900 text-slate-500 p-4 rounded-lg text-xs font-mono overflow-auto hidden empty:hidden">
                Click test to view response...
              </pre>
            </div>
          </div>
        </section>
      </div>

      <AssetDetailDrawer 
        open={drawerOpen} 
        onClose={closeDrawer} 
        asset={selectedAsset} 
      />
    </div>
  );
}

export default App;
