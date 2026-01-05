
import { Lead, LeadStatus, User, UserRole, Message, LeadStatusHistory } from '../types';

// Initial Mock Data
let leads: Lead[] = [
  { id: '1', name: 'Juan Pérez', phone: '+34600111222', status: LeadStatus.PRODUCCION, tags: ['muestra_enviada'], assignedToId: 'comercial_1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '2', name: 'María García', phone: '+34600333444', status: LeadStatus.BOCETO_PROCESO, tags: [], assignedToId: 'comercial_1', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: '3', name: 'Pedro Sánchez', phone: '+34600555666', status: LeadStatus.PENDIENTE_PAGO, tags: ['muestra_revisada'], assignedToId: 'comercial_2', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

let users: User[] = [
  { id: 'admin_1', name: 'Admin Fénix', email: 'admin@fenix.com', role: UserRole.ADMIN },
  { id: 'comercial_1', name: 'Carlos Comercial', email: 'carlos@fenix.com', role: UserRole.COMERCIAL, whatsappAccount: { id: 'w1', apiKey: 'yc_key_1', phoneNumberId: 'ph_1' } },
  { id: 'comercial_2', name: 'Ana Ventas', email: 'ana@fenix.com', role: UserRole.COMERCIAL, whatsappAccount: { id: 'w2', apiKey: 'yc_key_2', phoneNumberId: 'ph_2' } },
];

let messages: Message[] = [
  { id: 'm1', leadId: '1', senderId: 'comercial_1', content: '¡Hola! Estamos procesando tu pedido.', timestamp: new Date().toISOString(), status: 'read' },
  { id: 'm2', leadId: '1', senderId: 'LEAD', content: 'Muchas gracias, quedo a la espera.', timestamp: new Date().toISOString(), status: 'read' },
];

let history: LeadStatusHistory[] = [];

export const mockApi = {
  login: async (email: string): Promise<User | null> => {
    await new Promise(r => setTimeout(r, 800));
    const user = users.find(u => u.email === email.toLowerCase());
    return user || null;
  },

  getLeads: async (userId: string, role: UserRole): Promise<Lead[]> => {
    await new Promise(r => setTimeout(r, 500));
    if (role === UserRole.ADMIN) return [...leads];
    return leads.filter(l => l.assignedToId === userId);
  },

  getLead: async (id: string): Promise<Lead | undefined> => {
    return leads.find(l => l.id === id);
  },

  updateLeadStatus: async (leadId: string, newStatus: LeadStatus, userId: string): Promise<Lead> => {
    const leadIndex = leads.findIndex(l => l.id === leadId);
    const oldStatus = leads[leadIndex].status;
    leads[leadIndex] = { ...leads[leadIndex], status: newStatus, updatedAt: new Date().toISOString() };
    
    history.push({
      id: Math.random().toString(36),
      leadId,
      oldStatus,
      newStatus,
      userId,
      timestamp: new Date().toISOString()
    });
    
    return leads[leadIndex];
  },

  updateLeadTags: async (leadId: string, tags: string[]): Promise<Lead> => {
    const leadIndex = leads.findIndex(l => l.id === leadId);
    leads[leadIndex] = { ...leads[leadIndex], tags, updatedAt: new Date().toISOString() };
    return leads[leadIndex];
  },

  getMessages: async (leadId: string): Promise<Message[]> => {
    return messages.filter(m => m.leadId === leadId);
  },

  sendMessage: async (leadId: string, senderId: string, content: string): Promise<Message> => {
    const newMessage: Message = {
      id: Math.random().toString(36),
      leadId,
      senderId,
      content,
      timestamp: new Date().toISOString(),
      status: 'sent'
    };
    messages.push(newMessage);
    return newMessage;
  },

  getUsers: async (): Promise<User[]> => {
    return users;
  },

  getStatusHistory: async (leadId: string): Promise<LeadStatusHistory[]> => {
    return history.filter(h => h.leadId === leadId);
  }
};
