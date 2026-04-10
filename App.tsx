/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Target, 
  Calendar, 
  Search, 
  RotateCcw,
  Plus,
  Minus,
  BarChart3,
  X,
  ChevronLeft,
  ChevronRight,
  History,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Types
interface VisitRecord {
  clientId: number;
  timestamp: number;
}

interface Client {
  id: number;
  name: string;
  contact: string;
}

export default function App() {
  // State
  const [history, setHistory] = useState<VisitRecord[]>(() => {
    const saved = localStorage.getItem('visit_track_history');
    return saved ? JSON.parse(saved) : [];
  });

  const [goal, setGoal] = useState<number>(() => {
    const saved = localStorage.getItem('visit_track_goal');
    return saved ? parseInt(saved) : 50;
  });

  const [clients, setClients] = useState<Client[]>(() => {
    const saved = localStorage.getItem('visit_track_clients');
    if (saved) return JSON.parse(saved);
    
    // Default initial list
    return [
      { id: 1, name: "DROGARIA AMERICANA", contact: "CARLOS" },
      { id: 2, name: "DROGARIA POPULAR BH", contact: "NATANAEL" },
      { id: 3, name: "DROGARIA E PERFUMARIA SOUZA", contact: "GISLENE" },
      { id: 4, name: "DROGARIA AILTON", contact: "AILTON" },
      { id: 5, name: "DROGARIA DA FAMILIA", contact: "ESTEFANO" },
      { id: 6, name: "GUEDES E OLIVEIRA", contact: "JÚLIO" },
      { id: 7, name: "DROGARIA E PERFUMARIA VITORIA", contact: "MAGNO" },
      { id: 8, name: "DROGARIA E PERFUMARIA PLAZA", contact: "ERONILDES" },
      { id: 9, name: "VITORIA FARMA", contact: "DAIANE" },
      { id: 10, name: "FCIA SARA FARMA", contact: "CARLOS" },
      { id: 11, name: "DROGARIA KITTY LTDA", contact: "RODRIGO" },
      { id: 12, name: "DROGARIA REMEDIO DO POVO", contact: "VITOR" },
      { id: 13, name: "DROGARIA DO APOSENTADO", contact: "GUY" },
      { id: 14, name: "FCIA NOSSA SRA APARECIDA", contact: "MIRIAN" },
      { id: 15, name: "VIVIANE PACHECO TELES", contact: "VIVIANE" },
      { id: 16, name: "FARMACIA PADRE EUSTAQUIO", contact: "ALBANO" },
      { id: 17, name: "DROGARIA FARMA MELHOR", contact: "JOSÉ" },
      { id: 18, name: "VIVA FARMACEUTICA", contact: "FLAVIA" },
      { id: 19, name: "DROGARIA BASILIO", contact: "EDINILSON" },
      { id: 20, name: "DROGARIA E FARMACIA PEDROSA", contact: "GEOVANNA" },
      { id: 21, name: "DROGANOSSA", contact: "ADEL" },
      { id: 22, name: "DROGARIA CONECT", contact: "MAURILIO" },
      { id: 23, name: "LUZA FARMACIA E PERFUMARIA", contact: "GERALDO" },
      { id: 24, name: "DROGARIA COLIBRI", contact: "CARLOS" },
      { id: 25, name: "FCIA UNIVERSAL", contact: "WAGNER" },
      { id: 26, name: "DROG LIBANIO", contact: "WOLKMAR" },
      { id: 27, name: "DROGARIA BOA FORMA", contact: "BEATRIZ" },
      { id: 28, name: "DROGARIA SANTO ANDRE LTDA", contact: "GEOVANE" },
      { id: 29, name: "DROGARIA ALVORADA", contact: "FERNANDA" },
      { id: 30, name: "SOCIEDADE COM. S. HELENA LTDA", contact: "ANA" },
      { id: 31, name: "DROGARIA SAO CAMILO", contact: "JACKELINE" },
      { id: 32, name: "FCIA WEBFARMA", contact: "FERNANDA" },
      { id: 33, name: "APP FHARMA", contact: "TONINHO" },
      { id: 34, name: "DROGAVITA LTDA", contact: "CLEITON" },
      { id: 35, name: "DROGARIA JARDIM AMERICA", contact: "ANDRE" },
      { id: 36, name: "FCIA NOVA DERMA", contact: "ÂNGELO" },
      { id: 37, name: "DROG POLLYANNA", contact: "CARLOS" },
      { id: 38, name: "DROGARIA ORIENTE LTDA", contact: "ALBANO" },
      { id: 39, name: "DROGAPAM", contact: "KIRLONIO" },
      { id: 40, name: "DROG FLEX FARMA BH", contact: "PATRÍCIA" },
      { id: 41, name: "DROGARIA BOM TEMPO", contact: "GRAZIELE" },
      { id: 42, name: "DROG REICIL", contact: "JULIA" },
      { id: 43, name: "DROG RIO BRANCO", contact: "ALEX" },
      { id: 44, name: "DROGARIA FERNANDES", contact: "DEBORAH" },
      { id: 45, name: "DROGARIA POPULAR VENDA NOVA", contact: "LUCAS" },
      { id: 46, name: "GRAN FARMA", contact: "BRUNO" },
      { id: 47, name: "R M DROGARIA POPULAR", contact: "CILENE" },
      { id: 48, name: "DROGARIA LOYOLA", contact: "MANUEL" },
      { id: 49, name: "DIMENSAO FARMA", contact: "ANDRÉ" },
      { id: 50, name: "GRAND FARMA", contact: "VICTOR" },
      { id: 51, name: "DROGARIA BEM MAIS POPULAR", contact: "GABRIEL" },
      { id: 52, name: "DROGARIA KATIA", contact: "CLEUBER" },
      { id: 53, name: "DROGARIA PERF W & R LTDA ME", contact: "PATRICK" },
      { id: 54, name: "DROGARIA KATIA", contact: "DUDA" },
      { id: 55, name: "DROGARIA KATIA POPULAR", contact: "MICHELLE" },
      { id: 56, name: "DROGARIA ALELUIA", contact: "EGBERTo" },
      { id: 57, name: "DROGARIAS MINAS FORTE", contact: "LUCAS" },
      { id: 58, name: "MINAS FORTE POPULAR", contact: "LUCAS" },
      { id: 59, name: "DROG GRAFARMA", contact: "LINCOLN" },
      { id: 60, name: "CANCAO NOVA DROGARIA", contact: "MICHELE" },
      { id: 61, name: "RM DROGARIA POPULAR", contact: "REINALDO" },
      { id: 62, name: "DROGARIA RIO LTDA", contact: "CÉSAR" },
      { id: 63, name: "DROGARIA NATIVELLE", contact: "ROSEMBERG" },
      { id: 64, name: "DROGARIA HORIZONTE", contact: "ODETE" },
      { id: 65, name: "DROG VILARINHO LTDA", contact: "ODETE" },
      { id: 66, name: "DROGARIA BEZERRA MENDES", contact: "NATÁLIA" },
      { id: 67, name: "DROGADELLAS LTDA", contact: "ROBERTA" },
      { id: 68, name: "SARA FARMA", contact: "SARA" },
      { id: 69, name: "RS POPULAR", contact: "SIRLENE" },
      { id: 70, name: "REMÉDIO DO POVO", contact: "MARCELO" },
      { id: 71, name: "DROGARIA POPULAR JUSTINOPOLIS", contact: "WASHINGTON" },
      { id: 72, name: "DROGARIA DO REINO", contact: "ZIEL" },
      { id: 73, name: "DROGARIA KATIA DRUGSTORE", contact: "HERMANO" },
      { id: 74, name: "DROGAZUL DROGARIA POPULAR", contact: "DEIVIANE" },
      { id: 75, name: "DROGARIA KATIA", contact: "MAURO" },
      { id: 76, name: "DROGARIA KATIA", contact: "MILENY" },
      { id: 77, name: "IDEAL PHARMA", contact: "FERNANDO" }
    ];
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [showReports, setShowReports] = useState(false);
  const [isManagingClients, setIsManagingClients] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [newClient, setNewClient] = useState({ name: '', contact: '' });
  const [tempGoal, setTempGoal] = useState(goal.toString());

  // Persistence
  useEffect(() => {
    localStorage.setItem('visit_track_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('visit_track_goal', goal.toString());
  }, [goal]);

  useEffect(() => {
    localStorage.setItem('visit_track_clients', JSON.stringify(clients));
  }, [clients]);

  // Calculations
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const currentMonthVisits = history.filter(record => {
    const d = new Date(record.timestamp);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalVisits = currentMonthVisits.length;
  const progress = Math.min((totalVisits / (goal || 1)) * 100, 100);
  const monthName = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(now);

  const filteredClients = clients.filter(client => 
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.contact.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Client-specific counts for the current month
  const clientVisitCounts = useMemo(() => {
    const counts: { [id: number]: number } = {};
    currentMonthVisits.forEach(v => {
      counts[v.clientId] = (counts[v.clientId] || 0) + 1;
    });
    return counts;
  }, [currentMonthVisits]);

  // Handlers
  const handleAddVisit = (clientId: number) => {
    setHistory(prev => [...prev, { clientId, timestamp: Date.now() }]);
  };

  const handleRemoveVisit = (clientId: number) => {
    setHistory(prev => {
      const lastIndex = [...prev].reverse().findIndex(record => {
        const d = new Date(record.timestamp);
        return record.clientId === clientId && 
               d.getMonth() === currentMonth && 
               d.getFullYear() === currentYear;
      });

      if (lastIndex === -1) return prev;

      const actualIndex = prev.length - 1 - lastIndex;
      const newHistory = [...prev];
      newHistory.splice(actualIndex, 1);
      return newHistory;
    });
  };

  const handleReset = () => {
    if (window.confirm('Tem certeza que deseja resetar todas as visitas deste mês?')) {
      setHistory(prev => prev.filter(record => {
        const d = new Date(record.timestamp);
        return d.getMonth() !== currentMonth || d.getFullYear() !== currentYear;
      }));
    }
  };

  const handleSaveGoal = () => {
    const newGoal = parseInt(tempGoal);
    if (!isNaN(newGoal) && newGoal > 0) {
      setGoal(newGoal);
      setIsEditingGoal(false);
    }
  };

  // CRUD Handlers
  const handleAddClient = () => {
    if (newClient.name && newClient.contact) {
      const id = clients.length > 0 ? Math.max(...clients.map(c => c.id)) + 1 : 1;
      setClients(prev => [...prev, { id, ...newClient }]);
      setNewClient({ name: '', contact: '' });
      setIsManagingClients(false);
    }
  };

  const handleUpdateClient = () => {
    if (editingClient) {
      setClients(prev => prev.map(c => c.id === editingClient.id ? editingClient : c));
      setEditingClient(null);
    }
  };

  const handleDeleteClient = (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir esta drogaria? O histórico de visitas será mantido, mas não aparecerá mais na lista principal.')) {
      setClients(prev => prev.filter(c => c.id !== id));
    }
  };

  // Report Calculations
  const reports = useMemo(() => {
    const monthly: { [key: string]: number } = {};
    const weekly: { [key: string]: number } = {};

    history.forEach(record => {
      const d = new Date(record.timestamp);
      const monthKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      monthly[monthKey] = (monthly[monthKey] || 0) + 1;

      const firstDayOfYear = new Date(d.getFullYear(), 0, 1);
      const pastDaysOfYear = (d.getTime() - firstDayOfYear.getTime()) / 86400000;
      const weekNum = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
      const weekKey = `${d.getFullYear()}-S${String(weekNum).padStart(2, '0')}`;
      weekly[weekKey] = (weekly[weekKey] || 0) + 1;
    });

    return {
      monthly: Object.entries(monthly).sort((a, b) => b[0].localeCompare(a[0])),
      weekly: Object.entries(weekly).sort((a, b) => b[0].localeCompare(a[0]))
    };
  }, [history]);

  return (
    <div className="min-h-screen bg-black text-white font-sans pb-20">
      {/* Header / Stats Card */}
      <div className="bg-zinc-900 border-b border-zinc-800 sticky top-0 z-10 px-4 pt-6 pb-4 shadow-sm">
        <div className="max-w-md mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-blue-500">VisitTrack</h1>
              <p className="text-xs text-zinc-500 uppercase tracking-wider font-semibold flex items-center gap-1">
                <Calendar size={12} /> {monthName}
              </p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsManagingClients(true)}
                className="p-2 text-zinc-500 hover:text-blue-500 transition-colors"
                title="Gerenciar Drogarias"
              >
                <Plus size={22} />
              </button>
              <button 
                onClick={() => setShowReports(true)}
                className="p-2 text-zinc-500 hover:text-blue-500 transition-colors"
                title="Relatórios"
              >
                <BarChart3 size={22} />
              </button>
              <button 
                onClick={handleReset}
                className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                title="Resetar mês"
              >
                <RotateCcw size={22} />
              </button>
            </div>
          </div>

          {/* Progress Section */}
          <div className="space-y-3">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Progresso Mensal</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold tracking-tighter text-blue-500">{totalVisits}</span>
                  <span className="text-zinc-700 text-lg font-medium">/ {goal}</span>
                </div>
              </div>
              <div className="text-right">
                <button 
                  onClick={() => {
                    setTempGoal(goal.toString());
                    setIsEditingGoal(true);
                  }}
                  className="text-[10px] font-bold text-blue-500 hover:text-blue-400 uppercase tracking-widest flex items-center gap-1 ml-auto mb-1"
                >
                  <Target size={10} /> Ajustar Meta
                </button>
                <div className="text-2xl font-bold text-white">{Math.round(progress)}%</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2.5 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 mt-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
          <input 
            type="text"
            placeholder="Buscar drogaria ou contato..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all text-white placeholder:text-zinc-600"
          />
        </div>

        {/* Client List */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Drogarias ({filteredClients.length})</h2>
          </div>
          <div className="grid gap-3">
            <AnimatePresence mode="popLayout">
              {filteredClients.map((client) => (
                <motion.div 
                  key={client.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-zinc-900 rounded-2xl p-4 border border-zinc-800 shadow-sm flex items-center justify-between group hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 shrink-0">
                      <Users size={20} />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-white text-sm leading-tight truncate">{client.name}</h3>
                        <button 
                          onClick={() => setEditingClient(client)}
                          className="p-1 text-zinc-600 hover:text-blue-500 transition-colors"
                          title="Editar"
                        >
                          <History size={12} />
                        </button>
                        <button 
                          onClick={() => handleDeleteClient(client.id)}
                          className="p-1 text-zinc-600 hover:text-red-500 transition-colors"
                          title="Excluir"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      <span className="text-[11px] font-semibold text-blue-400 uppercase tracking-wide mt-0.5 truncate">
                        {client.contact}
                      </span>
                      <p className={`text-[10px] font-bold mt-1 ${clientVisitCounts[client.id] ? 'text-zinc-400' : 'text-zinc-700'}`}>
                        {clientVisitCounts[client.id] ? `${clientVisitCounts[client.id]} visitas este mês` : 'Nenhuma visita'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4 shrink-0">
                    <button 
                      onClick={() => handleRemoveVisit(client.id)}
                      disabled={!clientVisitCounts[client.id]}
                      className={`p-2.5 rounded-xl transition-all active:scale-90 ${
                        clientVisitCounts[client.id] 
                          ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' 
                          : 'bg-zinc-800 text-zinc-700 cursor-not-allowed'
                      }`}
                      title="Remover visita"
                    >
                      <Minus size={18} />
                    </button>
                    <button 
                      onClick={() => handleAddVisit(client.id)}
                      className="p-2.5 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-all active:scale-90"
                      title="Adicionar visita"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* Goal Modal */}
      <AnimatePresence>
        {isEditingGoal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditingGoal(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-8 w-full max-w-sm relative shadow-2xl"
            >
              <h3 className="text-xl font-bold mb-1 text-center text-white">Definir Meta</h3>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-8 text-center">Visitas planejadas p/ mês</p>
              
              <input 
                type="number"
                value={tempGoal}
                onChange={(e) => setTempGoal(e.target.value)}
                autoFocus
                className="w-full text-5xl font-bold tracking-tighter border-none bg-zinc-800 rounded-2xl py-6 mb-8 focus:outline-none text-center text-blue-500 text-white"
              />

              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditingGoal(false)}
                  className="flex-1 py-4 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-800 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveGoal}
                  className="flex-1 py-4 rounded-2xl font-bold bg-blue-600 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-colors"
                >
                  Salvar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manage Clients Modal (Add) */}
      <AnimatePresence>
        {isManagingClients && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsManagingClients(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-8 w-full max-w-sm relative shadow-2xl"
            >
              <h3 className="text-xl font-bold mb-1 text-white">Nova Drogaria</h3>
              <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6">Adicionar à sua lista</p>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1 mb-1 block">Nome da Drogaria</label>
                  <input 
                    type="text"
                    value={newClient.name}
                    onChange={(e) => setNewClient({...newClient, name: e.target.value})}
                    placeholder="Ex: Drogaria Central"
                    className="w-full bg-zinc-800 border-none rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1 mb-1 block">Nome do Contato</label>
                  <input 
                    type="text"
                    value={newClient.contact}
                    onChange={(e) => setNewClient({...newClient, contact: e.target.value})}
                    placeholder="Ex: João Silva"
                    className="w-full bg-zinc-800 border-none rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm text-white placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setIsManagingClients(false)}
                  className="flex-1 py-4 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-800 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleAddClient}
                  disabled={!newClient.name || !newClient.contact}
                  className="flex-1 py-4 rounded-2xl font-bold bg-blue-600 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-colors disabled:opacity-50 disabled:shadow-none"
                >
                  Adicionar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Client Modal */}
      <AnimatePresence>
        {editingClient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingClient(null)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-8 w-full max-w-sm relative shadow-2xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white">Editar Dados</h3>
                  <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Atualizar informações</p>
                </div>
                <button 
                  onClick={() => handleDeleteClient(editingClient.id)}
                  className="p-2 text-red-400 hover:text-red-500 transition-colors"
                  title="Excluir Drogaria"
                >
                  <Trash2 size={20} />
                </button>
              </div>
              
              <div className="space-y-4 mb-8">
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1 mb-1 block">Nome da Drogaria</label>
                  <input 
                    type="text"
                    value={editingClient.name}
                    onChange={(e) => setEditingClient({...editingClient, name: e.target.value})}
                    className="w-full bg-zinc-800 border-none rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest ml-1 mb-1 block">Nome do Contato</label>
                  <input 
                    type="text"
                    value={editingClient.contact}
                    onChange={(e) => setEditingClient({...editingClient, contact: e.target.value})}
                    className="w-full bg-zinc-800 border-none rounded-xl py-4 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all font-bold text-sm text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setEditingClient(null)}
                  className="flex-1 py-4 rounded-2xl font-bold text-zinc-500 hover:bg-zinc-800 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleUpdateClient}
                  className="flex-1 py-4 rounded-2xl font-bold bg-blue-600 text-white shadow-lg shadow-blue-900/20 hover:bg-blue-500 transition-colors"
                >
                  Salvar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Goal Modal */}
      <AnimatePresence>
        {isEditingGoal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsEditingGoal(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[32px] p-8 w-full max-w-sm relative shadow-2xl"
            >
              <h3 className="text-xl font-bold mb-1">Definir Meta</h3>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-8">Visitas planejadas p/ mês</p>
              
              <input 
                type="number"
                value={tempGoal}
                onChange={(e) => setTempGoal(e.target.value)}
                autoFocus
                className="w-full text-5xl font-bold tracking-tighter border-none bg-gray-50 rounded-2xl py-6 mb-8 focus:outline-none text-center text-blue-600"
              />

              <div className="flex gap-3">
                <button 
                  onClick={() => setIsEditingGoal(false)}
                  className="flex-1 py-4 rounded-2xl font-bold text-gray-400 hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveGoal}
                  className="flex-1 py-4 rounded-2xl font-bold bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700 transition-colors"
                >
                  Salvar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reports Modal */}
      <AnimatePresence>
        {showReports && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReports(false)}
              className="absolute inset-0 bg-black/20 backdrop-blur-md"
            />
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-zinc-900 border-t border-zinc-800 sm:border sm:rounded-[32px] rounded-t-[32px] p-6 w-full max-w-md relative shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-8 sticky top-0 bg-zinc-900 pb-2 z-10">
                <div>
                  <h3 className="text-xl font-bold text-white">Relatórios</h3>
                  <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Histórico de Visitas</p>
                </div>
                <button 
                  onClick={() => setShowReports(false)}
                  className="p-2 bg-zinc-800 rounded-full text-zinc-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-8">
                {/* Weekly Report */}
                <section>
                  <h4 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <History size={12} /> Semana a Semana
                  </h4>
                  <div className="space-y-2">
                    {reports.weekly.length > 0 ? reports.weekly.map(([key, count]) => (
                      <div key={key} className="flex justify-between items-center p-4 bg-zinc-800 rounded-2xl border border-zinc-700/50">
                        <span className="font-bold text-sm text-zinc-300">{key.replace('-S', ' - Semana ')}</span>
                        <span className="bg-zinc-900 px-3 py-1 rounded-lg text-blue-400 font-bold text-sm shadow-sm border border-zinc-700">{count} visitas</span>
                      </div>
                    )) : (
                      <p className="text-center text-zinc-600 py-4 text-sm">Nenhum dado semanal disponível</p>
                    )}
                  </div>
                </section>

                {/* Monthly Report */}
                <section>
                  <h4 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                    <Calendar size={12} /> Mês a Mês
                  </h4>
                  <div className="space-y-2">
                    {reports.monthly.length > 0 ? reports.monthly.map(([key, count]) => {
                      const [year, month] = key.split('-');
                      const date = new Date(parseInt(year), parseInt(month) - 1);
                      const formattedMonth = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(date);
                      return (
                        <div key={key} className="flex justify-between items-center p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                          <span className="font-bold text-sm text-blue-100 capitalize">{formattedMonth}</span>
                          <span className="bg-blue-600 px-3 py-1 rounded-lg text-white font-bold text-sm shadow-md">{count} visitas</span>
                        </div>
                      );
                    }) : (
                      <p className="text-center text-zinc-600 py-4 text-sm">Nenhum dado mensal disponível</p>
                    )}
                  </div>
                </section>
              </div>

              <button 
                onClick={() => setShowReports(false)}
                className="w-full mt-8 py-4 rounded-2xl font-bold bg-zinc-800 text-zinc-400 hover:bg-zinc-700 transition-colors"
              >
                Fechar
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {filteredClients.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-zinc-700">
          <Search size={48} strokeWidth={1.5} className="mb-4 opacity-20" />
          <p className="text-sm font-medium">Nenhum cliente encontrado</p>
        </div>
      )}
    </div>
  );
}
