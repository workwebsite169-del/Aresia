import React, { useState } from 'react';
import { Settings, Shield, Sparkles, Server, Check, X, Moon, Sun, Cpu } from 'lucide-react';

interface GlobalSettingsModalProps {
  onClose: () => void;
}

export const GlobalSettingsModal: React.FC<GlobalSettingsModalProps> = ({ onClose }) => {
  const [model, setModel] = useState('gemini-3.7-flash');
  const [theme, setTheme] = useState('dark');
  const [autoRepair, setAutoRepair] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('astrea_settings', JSON.stringify({ model, theme, autoRepair }));
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl relative text-slate-100">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Platform & AI Settings</h3>
              <p className="text-[11px] text-slate-400">Configure Astréa Website Builder preferences</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          {/* AI Model Preference */}
          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" />
              <span>AI Generation Model</span>
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-emerald-500"
            >
              <option value="gemini-3.7-flash">Gemini 3.7 Flash (Fastest, High Code Quality)</option>
              <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Reasoning & Complex Apps)</option>
            </select>
          </div>

          {/* Auto-Repair Toggle */}
          <div className="flex items-center justify-between p-3 bg-slate-950 border border-slate-800 rounded-xl">
            <div className="space-y-0.5">
              <div className="font-semibold text-slate-200">Automatic Code Repair</div>
              <div className="text-[11px] text-slate-400">Auto-fix missing HTML tags, styles, and syntax warnings</div>
            </div>
            <button
              onClick={() => setAutoRepair(!autoRepair)}
              className={`w-10 h-6 rounded-full transition-colors relative ${
                autoRepair ? 'bg-emerald-500' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-slate-950 absolute top-1 transition-transform ${
                  autoRepair ? 'right-1' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* Environment Status */}
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl space-y-1">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Shield className="w-3.5 h-3.5" />
              <span>Server-Side Gemini API Proxy Active</span>
            </div>
            <p className="text-[11px] text-slate-400">
              API requests are securely routed via Cloud Run Express server with zero client-side key leakage.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition flex items-center gap-1.5 shadow-md shadow-emerald-500/20"
          >
            {saved ? <Check className="w-3.5 h-3.5" /> : null}
            <span>{saved ? 'Saved!' : 'Save Settings'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
