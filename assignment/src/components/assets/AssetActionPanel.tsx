import React, { useState } from 'react';

interface Props {
  status: 'Open' | 'Presale' | 'Closed';
}

export const AssetActionPanel: React.FC<Props> = ({ status }) => {
  // Mock wallet state
  const [isWalletConnected, setIsWalletConnected] = useState(false);

  return (
    <div className="mt-8 border-t border-slate-200 dark:border-slate-700 pt-6">
      <div className="flex justify-between items-center mb-4">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Wallet Connection</span>
        <button 
          onClick={() => setIsWalletConnected(!isWalletConnected)}
          className={`text-xs px-2 py-1 rounded ${isWalletConnected ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}
        >
          {isWalletConnected ? 'Connected (Mock)' : 'Disconnected (Mock)'}
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {!isWalletConnected && (
          <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-3 rounded-lg text-sm text-amber-800 dark:text-amber-400 mb-2">
            Connect Wallet Required to invest
          </div>
        )}
        
        <button 
          className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-medium rounded-xl transition-colors"
        >
          View Full Details
        </button>

        {status === 'Presale' ? (
          <button 
            disabled={!isWalletConnected}
            className={`w-full py-3 px-4 font-medium rounded-xl transition-all shadow-sm ${
              isWalletConnected 
                ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-500/20' 
                : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
            }`}
          >
            Go To Presale
          </button>
        ) : (
          <button 
            disabled={!isWalletConnected || status === 'Closed'}
            className={`w-full py-3 px-4 font-medium rounded-xl transition-all shadow-sm ${
              !isWalletConnected || status === 'Closed'
                ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
            }`}
          >
            {status === 'Closed' ? 'Investment Closed' : 'Request Access'}
          </button>
        )}
      </div>
    </div>
  );
};
