
import React, { useState, useEffect } from 'react';
import { LeadStatus, User, LeadStatusHistory } from '../types';
import { leadService } from '../services/leadService';
import { AVAILABLE_TAGS } from '../constants';
import { useLeadStore } from '../store/useLeadStore';

interface LeadDetailsProps {
  leadId: string;
  user: User;
  onBack: () => void;
  onOpenChat: () => void;
}

export const LeadDetails: React.FC<LeadDetailsProps> = ({ leadId, user, onBack, onOpenChat }) => {
  const { selectedLead: lead, updateLeadStatus, updateLeadTags } = useLeadStore();
  const [history, setHistory] = useState<LeadStatusHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const h = await leadService.getStatusHistory(leadId);
        setHistory(h);
      } catch (err) {
        console.error("Error fetching history", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [leadId]);

  const handleStatusChange = async (newStatus: LeadStatus) => {
    if (!lead) return;
    try {
      await updateLeadStatus(lead.id, newStatus, user.id);
      const newHistory = await leadService.getStatusHistory(lead.id);
      setHistory(newHistory);
    } catch (err) {
      alert("Error actualizando estado");
    }
  };

  const toggleTag = async (tag: string) => {
    if (!lead) return;
    try {
      const newTags = lead.tags.includes(tag) 
        ? lead.tags.filter(t => t !== tag)
        : [...lead.tags, tag];
      await updateLeadTags(lead.id, newTags);
    } catch (err) {
      alert("Error actualizando etiquetas");
    }
  };

  if (loading && !lead) return <div className="p-8 text-center text-slate-400">Cargando detalle...</div>;
  if (!lead) return <div className="p-8 text-center text-slate-400">Lead no encontrado.</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
          ⬅️
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{lead.name}</h2>
          <p className="text-slate-500">{lead.phone}</p>
        </div>
        <div className="ml-auto flex gap-3">
          <button 
            onClick={onOpenChat}
            className="bg-indigo-600 text-white px-6 py-2 rounded-xl hover:bg-indigo-700 transition-colors flex items-center gap-2 font-medium"
          >
            <span>💬</span> Abrir Chat
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <span>📋</span> Estado de Producción
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.values(LeadStatus).map(status => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`px-4 py-3 rounded-xl border text-sm transition-all text-left flex items-center justify-between ${
                    lead.status === status 
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-300 text-slate-600 bg-slate-50'
                  }`}
                >
                  {status}
                  {lead.status === status && <span>✅</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <span>📜</span> Historial de Estados
            </h3>
            <div className="space-y-4">
              {history.length === 0 ? (
                <p className="text-sm text-slate-400 italic">No hay cambios registrados todavía.</p>
              ) : (
                history.slice().reverse().map(h => (
                  <div key={h.id} className="flex gap-4 items-start pb-4 border-l-2 border-slate-100 ml-2 pl-6 relative">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-slate-200 border-2 border-white"></div>
                    <div>
                      <div className="text-sm text-slate-800">
                        Cambio de <span className="font-medium text-slate-500">{h.oldStatus}</span> a <span className="font-bold text-indigo-600">{h.newStatus}</span>
                      </div>
                      <div className="text-xs text-slate-400 mt-1">
                        {new Date(h.timestamp).toLocaleString()} • Por {h.userId}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <span>🏷️</span> Etiquetas (Muestras)
            </h3>
            <div className="space-y-2">
              {AVAILABLE_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-medium border transition-all text-left flex items-center justify-between ${
                    lead.tags.includes(tag)
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      : 'bg-slate-50 border-slate-100 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {tag.replace('_', ' ')}
                  {lead.tags.includes(tag) && <span>✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100 space-y-2">
            <h3 className="font-bold opacity-80 text-xs uppercase tracking-widest">Información del Lead</h3>
            <div className="space-y-3 pt-2">
              <div>
                <p className="text-[10px] opacity-60">FECHA REGISTRO</p>
                <p className="text-sm">{new Date(lead.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-[10px] opacity-60">COMERCIAL ASIGNADO</p>
                <p className="text-sm">{lead.assignedToId || 'Sin asignar'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
