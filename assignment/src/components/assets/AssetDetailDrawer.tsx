import React, { useEffect } from 'react';
import type { Asset } from '../../types';
import { AssetMetricGrid } from './AssetMetricGrid';
import { AssetRiskSummary } from './AssetRiskSummary';
import { AssetActionPanel } from './AssetActionPanel';

interface AssetDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  asset: Asset | null;
}

export const AssetDetailDrawer: React.FC<AssetDetailDrawerProps> = ({
  open,
  onClose,
  asset,
}) => {
  // Handle ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-slate-900 shadow-2xl z-50 overflow-y-auto transform transition-transform duration-300 ease-in-out flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white truncate pr-4">
            {asset?.name || 'Asset Details'}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
            aria-label="Close drawer"
          >
            <svg xmlns="http://www.w3.org/20event.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Content */}
        {asset ? (
          <div className="p-6 flex-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">ID: {asset.id}</p>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">{asset.type}</p>
              </div>
            </div>

            <AssetMetricGrid asset={asset} />
            <AssetRiskSummary asset={asset} />
            <AssetActionPanel status={asset.status} />
          </div>
        ) : (
          <div className="p-6 flex items-center justify-center h-full text-slate-500 dark:text-slate-400">
            No asset data available.
          </div>
        )}
      </div>
    </>
  );
};
