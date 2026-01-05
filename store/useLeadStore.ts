
import { create } from 'zustand';
import { Lead, LeadStatus, UserRole } from '../types';
import { leadService } from '../services/leadService';

interface LeadState {
  leads: Lead[];
  selectedLead: Lead | null;
  loading: boolean;
  error: string | null;
  fetchLeads: (userId: string, role: UserRole) => Promise<void>;
  updateLeadStatus: (leadId: string, status: LeadStatus, userId: string) => Promise<void>;
  updateLeadTags: (leadId: string, tags: string[]) => Promise<void>;
  setSelectedLead: (lead: Lead | null) => void;
  selectLeadById: (leadId: string) => void;
}

export const useLeadStore = create<LeadState>((set, get) => ({
  leads: [],
  selectedLead: null,
  loading: false,
  error: null,

  fetchLeads: async (userId, role) => {
    set({ loading: true, error: null });
    try {
      const data = await leadService.fetchLeads(userId, role);
      set({ leads: data, loading: false });
    } catch (err: any) {
      set({ error: err.message, loading: false });
    }
  },

  updateLeadStatus: async (leadId, status, userId) => {
    try {
      const updated = await leadService.updateStatus(leadId, status, userId);
      set((state) => ({
        leads: state.leads.map((l) => (l.id === leadId ? updated : l)),
        selectedLead: state.selectedLead?.id === leadId ? updated : state.selectedLead,
      }));
    } catch (err: any) {
      console.error(err);
      throw err;
    }
  },

  updateLeadTags: async (leadId, tags) => {
    try {
      const updated = await leadService.updateTags(leadId, tags);
      set((state) => ({
        leads: state.leads.map((l) => (l.id === leadId ? updated : l)),
        selectedLead: state.selectedLead?.id === leadId ? updated : state.selectedLead,
      }));
    } catch (err: any) {
      console.error(err);
      throw err;
    }
  },

  setSelectedLead: (lead) => set({ selectedLead: lead }),
  
  selectLeadById: (leadId) => {
    const lead = get().leads.find(l => l.id === leadId) || null;
    set({ selectedLead: lead });
  }
}));
