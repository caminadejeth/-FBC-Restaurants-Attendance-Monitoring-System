import React from 'react';
import { SyncLog } from '../types';
import { GoogleSheetsPayload } from '../utils/googleSheetsSync';
import { CheckCircle2, ExternalLink, Download, X, FileSpreadsheet } from 'lucide-react';

interface GoogleSheetsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  syncLog: SyncLog | null;
  payload: GoogleSheetsPayload;
}

export const GoogleSheetsSyncModal: React.FC<GoogleSheetsSyncModalProps> = ({
  isOpen,
  onClose,
  syncLog,
  payload,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-zinc-900 border border-amber-500/30 rounded-xl shadow-2xl max-w-lg w-full text-zinc-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-950">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-lg">
            <FileSpreadsheet className="w-5 h-5" />
            <span>Google Sheets Cloud Sync</span>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-200 transition-colors p-1 rounded-lg hover:bg-zinc-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="flex items-start gap-3 bg-emerald-950/40 border border-emerald-500/30 rounded-lg p-3 text-emerald-300">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold text-emerald-200">Sync Complete</p>
              <p className="text-emerald-300/80 text-xs mt-0.5">
                {syncLog?.message || 'Data sync processed successfully.'}
              </p>
            </div>
          </div>

          <div className="space-y-2 text-sm bg-zinc-950/60 rounded-lg p-3 border border-zinc-800">
            <div className="flex justify-between py-1 border-b border-zinc-800/60">
              <span className="text-zinc-400">Synced By:</span>
              <span className="font-medium">{syncLog?.syncedBy || 'System'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/60">
              <span className="text-zinc-400">Timestamp:</span>
              <span className="font-medium text-xs">{syncLog?.syncedAt}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/60">
              <span className="text-zinc-400">1. Raw Punch Logs:</span>
              <span className="font-semibold text-amber-400">{payload.rawLogs.length} rows</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/60">
              <span className="text-zinc-400">2. Daily Summaries:</span>
              <span className="font-semibold text-amber-400">{payload.dailySummaries.length} rows</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/60">
              <span className="text-zinc-400">3. Payroll Summary:</span>
              <span className="font-semibold text-amber-400">{payload.payrollSummaries.length} rows</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 border-t border-zinc-800 bg-zinc-950 flex gap-3 justify-end">
          {syncLog?.sheetUrl && (
            <a
              href={syncLog.sheetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-lg text-sm flex items-center gap-2 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Open Google Sheet
            </a>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-semibold rounded-lg text-sm transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
