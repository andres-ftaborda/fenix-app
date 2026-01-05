
import { Lead, LeadStatus, LeadStatusHistory, UserRole } from '../types';
import { mockApi } from './mockApi';

export const leadService = {
  async fetchLeads(userId: string, role: UserRole): Promise<Lead[]> {
    return await mockApi.getLeads(userId, role);
  },

  async getLeadDetail(leadId: string): Promise<Lead> {
    const lead = await mockApi.getLead(leadId);
    if (!lead) throw new Error('Lead no encontrado');
    return lead;
  },

  async updateStatus(leadId: string, status: LeadStatus, userId: string): Promise<Lead> {
    // Here we could add validation logic before sending to API
    return await mockApi.updateLeadStatus(leadId, status, userId);
  },

  async updateTags(leadId: string, tags: string[]): Promise<Lead> {
    return await mockApi.updateLeadTags(leadId, tags);
  },

  async getStatusHistory(leadId: string): Promise<LeadStatusHistory[]> {
    return await mockApi.getStatusHistory(leadId);
  }
};
