
export enum UserRole {
  ADMIN = 'ADMIN',
  COMERCIAL = 'COMERCIAL'
}

export enum LeadStatus {
  PRODUCCION = 'Producción',
  BOCETO_PROCESO = 'Boceto en proceso',
  REPETICIONES = 'Repeticiones',
  BOCETO_ATRASADO = 'Boceto atrasado',
  PENDIENTE_PAGO = 'Pendiente de pago'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  whatsappAccount?: WhatsAppAccount;
}

export interface WhatsAppAccount {
  id: string;
  apiKey: string;
  phoneNumberId: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  status: LeadStatus;
  tags: string[];
  assignedToId: string | null;
  createdAt: string;
  updatedAt: string;
  lastMessage?: string;
}

export interface LeadStatusHistory {
  id: string;
  leadId: string;
  oldStatus: LeadStatus;
  newStatus: LeadStatus;
  userId: string;
  timestamp: string;
}

export interface Message {
  id: string;
  leadId: string;
  senderId: string; // User ID or 'LEAD'
  content: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read' | 'failed';
}

export interface Conversation {
  leadId: string;
  messages: Message[];
}
