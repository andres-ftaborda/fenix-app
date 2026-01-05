
import React, { useState, useEffect } from 'react';
import { Lead, LeadStatus, User } from '../types';
import { LeadBadge } from '../components/LeadBadge';
import { useLeadStore } from '../store/useLeadStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';

interface DashboardProps {
  user: User;
  onViewLead: (lead: Lead) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onViewLead }) => {
  const { leads, loading, fetchLeads } = useLeadStore();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchLeads(user.id, user.role);
  }, [user, fetchLeads]);

  const filteredLeads = leads.filter(lead => {
    const matchesStatus = filterStatus === 'all' || lead.status === filterStatus;
    const matchesSearch = lead.name.toLowerCase().includes(search.toLowerCase()) || lead.phone.includes(search);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="p-8 space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Leads</h2>
          <p className="text-slate-500">Panel centralizado de prospectos.</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <Input
            placeholder="Buscar..."
            containerClassName="w-full md:w-64"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="px-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-medium"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Todos los estados</option>
            {Object.values(LeadStatus).map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <Button variant="secondary" onClick={() => fetchLeads(user.id, user.role)} leftIcon={<span>🔄</span>}>
            Actualizar
          </Button>
        </div>
      </div>

      <Card noPadding className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Lead</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Etiquetas</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Última Actividad</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">Sincronizando con el servidor...</td></tr>
              ) : filteredLeads.length === 0 ? (
                <tr><td colSpan={5} className="px-6 py-12 text-center text-slate-400">No hay registros disponibles.</td></tr>
              ) : (
                filteredLeads.map(lead => (
                  <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{lead.name}</div>
                      <div className="text-xs text-slate-500 font-medium">{lead.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <LeadBadge status={lead.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5 flex-wrap">
                        {lead.tags.map(tag => (
                          <span key={tag} className="text-[9px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200 font-semibold">
                            {tag.replace('_', ' ').toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                      {new Date(lead.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => onViewLead(lead)} className="text-indigo-600">
                        Gestionar
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
