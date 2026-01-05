
import { Message } from '../types';
import { mockApi } from './mockApi';

export const messageService = {
  async getConversation(leadId: string): Promise<Message[]> {
    return await mockApi.getMessages(leadId);
  },

  async sendWhatsApp(leadId: string, senderId: string, content: string): Promise<Message> {
    // In a real scenario, this service would handle YCloud API payload construction
    // and potentially retry logic for failed messages.
    return await mockApi.sendMessage(leadId, senderId, content);
  }
};
