
import React, { useState, useEffect, useRef } from 'react';
import { Message, User, LeadStatus } from '../types';
import { messageService } from '../services/messageService';
import { useLeadStore } from '../store/useLeadStore';
import { STATUS_COLORS } from '../constants';

interface InboxProps {
  user: User;
}

export const Inbox: React.FC<InboxProps> = ({ user }) => {
  const { leads, selectedLead, fetchLeads, updateLeadStatus, setSelectedLead } = useLeadStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showContactList, setShowContactList] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchLeads(user.id, user.role);
  }, [user, fetchLeads]);

  useEffect(() => {
    if (selectedLead) {
      const fetchMessages = async () => {
        const msgs = await messageService.getConversation(selectedLead.id);
        setMessages(msgs);
      };
      fetchMessages();
      // En móvil, al seleccionar un contacto, ocultamos la lista para ver el chat
      if (window.innerWidth < 1024) {
        setShowContactList(false);
      }
    }
  }, [selectedLead]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedLead) return;

    try {
      const newMsg = await messageService.sendWhatsApp(selectedLead.id, user.id, input);
      setMessages([...messages, newMsg]);
      setInput('');
    } catch (e) {
      alert("Error enviando mensaje");
    }
  };

  const handleStatusChange = async (newStatus: LeadStatus) => {
    if (!selectedLead) return;
    try {
      await updateLeadStatus(selectedLead.id, newStatus, user.id);
    } catch (e) {
      alert("Error actualizando estado");
    }
  };

  const filteredLeads = leads.filter(l => 
    statusFilter === 'all' || l.status === statusFilter
  );

  return (
    <div className="flex h-full lg:h-[calc(100vh-2rem)] lg:m-4 bg-white lg:rounded-2xl border-t lg:border border-slate-200 shadow-sm overflow-hidden relative">
      {/* Lista de Contactos */}
      <div className={`${showContactList ? 'flex' : 'hidden'} lg:flex w-full lg:w-80 border-r border-slate-100 flex-col bg-slate-50/50 absolute lg:relative inset-0 z-20 lg:z-auto`}>
        <div className="p-6 border-b border-slate-100 bg-white space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900">Conversaciones</h2>
          </div>
          
          <div className="relative">
            <select
              className="w-full pl-3 pr-10 py-2 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-white"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Filtrar por estado: Todos</option>
              {Object.values(LeadStatus).map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredLeads.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm italic">
              No hay leads con este estado.
            </div>
          ) : (
            filteredLeads.map(lead => (
              <button
                key={lead.id}
                onClick={() => setSelectedLead(lead)}
                className={`w-full flex items-center gap-3 p-4 transition-all border-b border-slate-50/50 ${
                  selectedLead?.id === lead.id 
                    ? 'bg-white border-l-4 border-l-indigo-600 shadow-sm' 
                    : 'hover:bg-slate-100/50'
                }`}
              >
                <div className="relative shrink-0">
                  <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                    {lead.name[0]}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${lead.status === LeadStatus.PRODUCCION ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                </div>
                <div className="flex-1 text-left overflow-hidden min-w-0">
                  <div className="flex justify-between items-baseline">
                    <span className="font-semibold text-slate-900 truncate">{lead.name}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1">
                    <p className="text-[10px] text-slate-500 truncate max-w-[100px]">{lead.phone}</p>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded-full border whitespace-nowrap ${STATUS_COLORS[lead.status]}`}>
                      {lead.status.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Área de Chat */}
      <div className={`flex-1 flex flex-col bg-[#F0F2F5] ${!showContactList ? 'flex' : 'hidden'} lg:flex`}>
        {selectedLead ? (
          <>
            <div className="p-4 bg-white border-b border-slate-100 flex items-center justify-between shadow-sm z-10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <button 
                  onClick={() => setShowContactList(true)}
                  className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-indigo-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <div className="shrink-0 w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                  {selectedLead.name[0]}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 leading-tight truncate">{selectedLead.name}</h3>
                  <p className="text-[10px] text-slate-500">{selectedLead.phone}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  className={`px-2 py-1.5 rounded-lg text-[10px] font-semibold border focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${STATUS_COLORS[selectedLead.status]}`}
                  value={selectedLead.status}
                  onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
                >
                  {Object.values(LeadStatus).map(s => (
                    <option key={s} value={s} className="bg-white text-slate-900">{s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
              {messages.map((msg) => {
                const isMine = msg.senderId === user.id;
                return (
                  <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] lg:max-w-[70%] px-4 py-2.5 rounded-2xl shadow-sm text-sm ${
                      isMine 
                        ? 'bg-indigo-600 text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 rounded-tl-none'
                    }`}>
                      <p className="break-words">{msg.content}</p>
                      <div className={`text-[10px] mt-1 text-right ${isMine ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        {isMine && <span className="ml-1">✓✓</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 bg-white border-t border-slate-100 shrink-0">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Escribe un mensaje..."
                  className="flex-1 px-4 py-3 bg-slate-100 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none border-none text-sm"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button 
                  type="submit"
                  className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100 flex items-center justify-center shrink-0"
                >
                  <svg className="w-6 h-6 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-4 p-8 text-center">
            <div className="w-20 h-20 bg-slate-200 rounded-full flex items-center justify-center text-4xl shadow-inner">💬</div>
            <p className="font-medium text-slate-500">Selecciona una conversación para empezar a chatear.</p>
            <button onClick={() => setShowContactList(true)} className="lg:hidden text-indigo-600 font-bold text-sm">Ver lista de contactos</button>
          </div>
        )}
      </div>
    </div>
  );
};
