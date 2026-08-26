import React, { useState } from 'react';
import { Project, DatabaseTable } from '../types';
import { Database, Plus, Trash2, Table, Download, Code, Check } from 'lucide-react';

interface DatabaseManagerProps {
  project: Project;
  onUpdateDatabase: (tables: DatabaseTable[]) => void;
}

export const DatabaseManager: React.FC<DatabaseManagerProps> = ({
  project,
  onUpdateDatabase,
}) => {
  const [tables, setTables] = useState<DatabaseTable[]>(project.database || []);
  const [selectedTableId, setSelectedTableId] = useState<string>(
    tables[0]?.id || ''
  );
  const [newTableName, setNewTableName] = useState('');
  const [newColKey, setNewColKey] = useState('');
  const [newColName, setNewColName] = useState('');
  const [copiedJson, setCopiedJson] = useState(false);

  const currentTable = tables.find((t) => t.id === selectedTableId) || tables[0];

  const handleAddTable = () => {
    if (!newTableName.trim()) return;
    const newT: DatabaseTable = {
      id: 'tbl_' + Date.now(),
      name: newTableName.trim(),
      columns: [
        { key: 'id', name: 'المعرف', type: 'number' },
        { key: 'created_at', name: 'تاريخ الإنشاء', type: 'date' },
      ],
      records: [{ id: 1, created_at: new Date().toISOString() }],
    };
    const updated = [...tables, newT];
    setTables(updated);
    setSelectedTableId(newT.id);
    onUpdateDatabase(updated);
    setNewTableName('');
  };

  const handleAddRecord = () => {
    if (!currentTable) return;
    const newRecord: Record<string, any> = {
      id: currentTable.records.length + 1,
    };
    currentTable.columns.forEach((c) => {
      if (c.key !== 'id') {
        newRecord[c.key] = c.type === 'number' ? 0 : c.type === 'date' ? new Date().toISOString() : 'قيمة جديدة';
      }
    });
    const updated = tables.map((t) => {
      if (t.id === currentTable.id) {
        return { ...t, records: [...t.records, newRecord] };
      }
      return t;
    });
    setTables(updated);
    onUpdateDatabase(updated);
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(tables, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar Tables List */}
      <div className="w-full md:w-64 bg-slate-900/80 border-r border-slate-800/80 p-4 flex flex-col justify-between shrink-0 space-y-4">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <div className="flex items-center gap-2 font-bold text-xs text-slate-200">
              <Database className="w-4 h-4 text-emerald-400" />
              <span>جداول البيانات (Mock DB)</span>
            </div>
          </div>

          <div className="space-y-1">
            {tables.map((t) => (
              <button
                key={t.id}
                onClick={() => setSelectedTableId(t.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition ${
                  selectedTableId === t.id
                    ? 'bg-slate-800 text-emerald-400 font-bold border border-slate-700'
                    : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Table className="w-3.5 h-3.5" />
                  <span>{t.name}</span>
                </div>
                <span className="text-[10px] bg-slate-950 px-1.5 py-0.5 rounded text-slate-500 font-mono">
                  {t.records.length}
                </span>
              </button>
            ))}
          </div>

          <div className="pt-2">
            <div className="flex gap-1.5">
              <input
                type="text"
                placeholder="اسم جدول جديد..."
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={handleAddTable}
                className="p-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-lg transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <button
          onClick={handleExportJson}
          className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition"
        >
          {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Code className="w-3.5 h-3.5" />}
          <span>{copiedJson ? 'تم نسخ JSON' : 'نسخ قاعدة البيانات (JSON)'}</span>
        </button>
      </div>

      {/* Main Table Viewer */}
      <div className="flex-1 p-6 overflow-y-auto space-y-4">
        {currentTable ? (
          <>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>جدول: {currentTable.name}</span>
                  <span className="text-xs text-slate-500 font-mono">({currentTable.records.length} سجلات)</span>
                </h3>
                <p className="text-xs text-slate-400">
                  يمكن لتطبيقك استدعاء هذه البيانات بسهولة عبر واجهات JS.
                </p>
              </div>

              <button
                onClick={handleAddRecord}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة سجل جديد</span>
              </button>
            </div>

            {/* Table Container */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-x-auto shadow-xl">
              <table className="w-full text-xs text-right">
                <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
                  <tr>
                    {currentTable.columns.map((c) => (
                      <th key={c.key} className="p-3 font-semibold">
                        {c.name} <span className="text-[10px] text-slate-600 font-mono">({c.key})</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px] text-slate-300">
                  {currentTable.records.map((r, i) => (
                    <tr key={i} className="hover:bg-slate-800/30">
                      {currentTable.columns.map((c) => (
                        <td key={c.key} className="p-3">
                          {String(r[c.key] ?? '-')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="text-center py-20 text-slate-500 text-sm">
            لا توجد جداول بيانات بعد. أضف جدولاً للبدء.
          </div>
        )}
      </div>
    </div>
  );
};
