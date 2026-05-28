import React from 'react';
import type { Asset } from '../../types';

interface Props {
  asset: Asset;
}

export const AssetMetricGrid: React.FC<Props> = ({ asset }) => {
  return (
    <div className="grid grid-cols-2 gap-4 my-6">
      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Target APY</p>
        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{asset.targetApy}%</p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Occupancy</p>
        <p className="text-2xl font-bold text-slate-900 dark:text-white">{asset.occupancy}%</p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 col-span-2">
        <div className="flex justify-between mb-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">Funding Progress</p>
          <p className="text-sm font-bold text-slate-900 dark:text-white">{asset.fundingProgress}%</p>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${asset.fundingProgress}%` }}
          ></div>
        </div>
      </div>
      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Location</p>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">{asset.location}</p>
      </div>
      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Min Participation</p>
        <p className="text-sm font-semibold text-slate-900 dark:text-white">${asset.minParticipationAmount.toLocaleString()}</p>
      </div>
    </div>
  );
};
