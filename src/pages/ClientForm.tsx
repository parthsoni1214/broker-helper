import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { getClients, saveClient, Client, generateId } from "@/lib/storage";
import { ArrowLeft, Save } from "lucide-react";

export default function ClientForm() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const isEditing = !!id && id !== "add";
  
  const [formData, setFormData] = useState<Partial<Client>>({
    name: "", phone: "", budget: 0, preferredArea: "", 
    bhk: "Any", tenantType: "Family", reminderDate: "", notes: ""
  });

  useEffect(() => {
    if (isEditing) {
      const client = getClients().find(c => c.id === id);
      if (client) setFormData(client);
    } else {
      // Default reminder to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setFormData(prev => ({ ...prev, reminderDate: tomorrow.toISOString().split('T')[0] }));
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: e.target.type === 'number' ? Number(value) : value 
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const client: Client = {
      ...(formData as Client),
      id: isEditing ? (id as string) : generateId(),
      createdAt: formData.createdAt || new Date().toISOString()
    };
    saveClient(client);
    setLocation("/clients");
  };

  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-lg font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent focus:bg-white transition-all";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2 ml-1";

  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-20 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button onClick={() => window.history.back()} className="p-3 -ml-2 rounded-full hover:bg-gray-100 text-gray-700 active:bg-gray-200 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {isEditing ? t('edit') : t('addClient')}
          </h1>
        </div>
        <button 
          onClick={handleSubmit}
          className="bg-primary text-white px-5 py-3 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-primary/90 active:scale-95 transition-transform min-h-[44px]"
        >
          <Save size={18} />
          {t('save')}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-6 pb-12">
        <div className="space-y-5">
          <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 space-y-4">
            <div>
              <label className={labelClass}>{t('clientName')} *</label>
              <input required type="text" name="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="e.g. Rahul Sharma" />
            </div>
            <div>
              <label className={labelClass}>{t('phone')} *</label>
              <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="10 digit number" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>{t('budget')}</label>
              <input type="number" name="budget" value={formData.budget || ''} onChange={handleChange} className={inputClass} placeholder="₹ max" />
            </div>
            <div>
              <label className={labelClass}>{t('bhk')}</label>
              <select name="bhk" value={formData.bhk} onChange={handleChange} className={inputClass}>
                <option value="Any">Any</option>
                <option value="Studio">Studio</option>
                <option value="1BHK">1 BHK</option>
                <option value="2BHK">2 BHK</option>
                <option value="3BHK">3 BHK</option>
                <option value="4BHK">4 BHK</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>{t('preferredArea')}</label>
            <input type="text" name="preferredArea" value={formData.preferredArea} onChange={handleChange} className={inputClass} placeholder="e.g. Adajan or Vesu" />
          </div>

          <div>
            <label className={labelClass}>{t('tenantType')}</label>
            <div className="flex p-1 bg-gray-100 rounded-xl">
              {['Family', 'Bachelor', 'Both'].map(type => (
                <label key={type} className={`flex-1 text-center py-3 rounded-lg font-bold text-sm cursor-pointer transition-colors ${formData.tenantType === type ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}>
                  <input type="radio" name="tenantType" value={type} checked={formData.tenantType === type} onChange={handleChange} className="hidden" />
                  {t(type.toLowerCase() as any)}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className={labelClass}>{t('reminderDate')}</label>
            <input type="date" name="reminderDate" value={formData.reminderDate} onChange={handleChange} className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>{t('notes')}</label>
            <textarea name="notes" value={formData.notes} onChange={handleChange} className={`${inputClass} min-h-[120px] resize-none`} placeholder="Specific requirements? Budget strict?" />
          </div>
        </div>
      </form>
    </div>
  );
}
