import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { getClients, Client, deleteClient } from "@/lib/storage";
import { Users, Plus, Phone, MessageCircle, Clock, Pencil, Trash2, Search } from "lucide-react";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function ClientList() {
  const { t } = useLanguage();
  const [clients, setClients] = useState<Client[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setClients(getClients());
  }, []);

  const handleDelete = () => {
    if (deleteId) {
      deleteClient(deleteId);
      setClients(getClients());
      setDeleteId(null);
    }
  };

  const isReminderDue = (dateStr: string) => {
    if (!dateStr) return false;
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date <= today;
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.phone.includes(search) ||
    c.preferredArea?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col w-full h-full pb-8">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-gray-900">{t('clients')}</h1>
          <Link href="/clients/add" className="bg-primary text-white rounded-xl font-bold flex items-center justify-center hover:bg-primary/90 active:scale-95 transition-transform shadow-sm min-w-[44px] min-h-[44px]">
            <Plus size={20} strokeWidth={3} />
          </Link>
        </div>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search size={20} />
          </div>
          <input 
            type="text" 
            placeholder={t('searchPlaceholder')} 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3.5 pl-11 pr-4 text-lg font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
          />
        </div>
      </div>

      <div className="p-4 space-y-4">
        {filteredClients.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={32} className="text-gray-400" />
            </div>
            <p className="text-xl text-gray-500 font-semibold">{t('noClients')}</p>
          </div>
        ) : (
          filteredClients.map(c => {
            const reminderDue = isReminderDue(c.reminderDate);
            return (
              <div key={c.id} className={`bg-white border-2 rounded-2xl p-5 shadow-sm relative ${reminderDue ? 'border-red-200 bg-red-50/10' : 'border-gray-100'}`}>
                {reminderDue && (
                  <div className="absolute top-0 right-0 bg-red-100 text-red-700 px-3 py-1 rounded-bl-xl rounded-tr-xl text-xs font-bold flex items-center gap-1">
                    <Clock size={12} /> {t('due')}
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-black text-gray-900 mb-1">{c.name}</h3>
                    <p className="text-gray-600 font-medium text-lg">{c.phone}</p>
                  </div>
                  <div className="flex gap-2 bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                    <Link href={`/clients/${c.id}/edit`} className="p-3 text-gray-600 hover:bg-white rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center">
                      <Pencil size={20} />
                    </Link>
                    <button onClick={() => setDeleteId(c.id)} className="p-3 text-red-600 hover:bg-white rounded-lg transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block mb-1">{t('lookingFor')}</span>
                    <span className="text-gray-900 font-bold">{c.bhk} • {c.preferredArea || 'Any'}</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block mb-1">{t('budgetLabel')}</span>
                    <span className="text-gray-900 font-bold text-lg leading-none">₹{c.budget?.toLocaleString('en-IN') || '-'}</span>
                  </div>
                </div>

                <div className="flex gap-3 mt-2">
                  <a href={`tel:${c.phone}`} className="flex-1 bg-blue-50 text-blue-700 py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 active:bg-blue-100 transition-colors border border-blue-100">
                    <Phone size={20} /> {t('call')}
                  </a>
                  <a href={`https://wa.me/91${c.phone.replace(/\D/g, '').replace(/^0/, '')}`} target="_blank" rel="noreferrer" className="flex-1 bg-green-50 text-green-700 py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 active:bg-green-100 transition-colors border border-green-100">
                    <MessageCircle size={20} /> {t('whatsapp')}
                  </a>
                </div>
              </div>
            );
          })
        )}
      </div>

      <ConfirmDialog 
        isOpen={!!deleteId}
        title={t('deleteClient')}
        message={`${t('areYouSure')}? ${t('cannotUndo')}`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
