
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './features/Dashboard';
import { LeadDetails } from './features/LeadDetails';
import { Inbox } from './features/Inbox';
import { Login } from './features/Login';
import { useAuthStore } from './store/useAuthStore';
import { useLeadStore } from './store/useLeadStore';

const App: React.FC = () => {
  const { user, logout, init } = useAuthStore();
  const { selectedLead, setSelectedLead } = useLeadStore();
  const [currentView, setCurrentView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    init();
  }, [init]);

  const handleViewLead = (lead: any) => {
    setSelectedLead(lead);
    setCurrentView('lead-detail');
  };

  const handleOpenChat = () => {
    setCurrentView('inbox');
  };

  if (!user) {
    return <Login onLoginSuccess={() => {}} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        role={user.role} 
        currentView={currentView} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={(v) => {
          setCurrentView(v);
          if (v !== 'lead-detail' && v !== 'inbox') setSelectedLead(null);
        }}
        onLogout={logout}
        userName={user.name}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header móvil: Solo visible en pantallas pequeñas */}
        <header className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔥</span>
            <span className="font-bold text-indigo-600 tracking-tight">FÉNIX</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </header>

        <main className="flex-1 overflow-y-auto">
          {currentView === 'dashboard' && (
            <Dashboard user={user} onViewLead={handleViewLead} />
          )}
          
          {currentView === 'lead-detail' && selectedLead && (
            <LeadDetails 
              leadId={selectedLead.id} 
              user={user} 
              onBack={() => setCurrentView('dashboard')}
              onOpenChat={handleOpenChat}
            />
          )}
          
          {currentView === 'inbox' && (
            <Inbox user={user} />
          )}

          {currentView === 'admin' && (
            <div className="p-8 max-w-5xl mx-auto space-y-8">
              <header>
                <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Configuración del Sistema</h2>
                <p className="text-slate-500 mt-1">Panel de administración global exclusivo.</p>
              </header>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="p-2 bg-indigo-50 text-indigo-600 rounded-lg text-xl">📱</span>
                    <div>
                      <h3 className="font-bold text-slate-800">Conexión YCloud</h3>
                      <p className="text-xs text-slate-500">API WhatsApp Business</p>
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 text-slate-500 border border-slate-100 rounded-xl text-[10px] font-mono mb-4 overflow-x-auto whitespace-nowrap">
                    KEY: **********************03A1
                    PHID: 349XXXXXXXX
                  </div>
                  <button className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Ver credenciales completas →</button>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="p-2 bg-green-50 text-green-600 rounded-lg text-xl">📊</span>
                    <div>
                      <h3 className="font-bold text-slate-800">Sincronización Sheets</h3>
                      <p className="text-xs text-slate-500">Ingesta automática de leads</p>
                    </div>
                  </div>
                  <button className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-indigo-100">
                    Sincronizar ahora
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
