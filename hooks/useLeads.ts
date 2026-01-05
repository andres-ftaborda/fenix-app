
import { useState, useEffect, useCallback } from 'react';
import { Lead, LeadStatus, User } from '../types';
import { leadService } from '../services/leadService';

export const useLeads = (user: User | null) => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLeads = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await leadService.fetchLeads(user.id, user.role);
      setLeads(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const updateLeadStatus = async (leadId: string, status: LeadStatus) => {
    if (!user) return;
    try {
      const updated = await leadService.updateStatus(leadId, status, user.id);
      setLeads(prev => prev.map(l => l.id === leadId ? updated : l));
      return updated;
    } catch (err: any) {
      throw err;
    }
  };

  return { leads, loading, error, refresh: fetchLeads, updateLeadStatus };
};
