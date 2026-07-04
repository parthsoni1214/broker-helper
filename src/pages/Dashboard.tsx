import { useLanguage } from "@/lib/i18n";
import { getProperties, getClients, getTasks } from "@/lib/storage";
import { useState, useEffect } from "react";
import { Building, Users, CalendarCheck, Plus, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { lang, setLang, t } = useLanguage();
  const [stats, setStats] = useState({ properties: 0, available: 0, clients: 0, todayTasks: 0 });

  useEffect(() => {
    const properties = getProperties();
    const clients = getClients();
    const tasks = getTasks();
    const today = new Date().toISOString().split('T')[0];

    setStats({
      properties: properties.length,
      available: properties.filter(p => p.status === 'Available').length,
      clients: clients.length,
      todayTasks: tasks.filter(t => t.date === today && !t.completed).length
    });
  }, []);

  return (
    <div className="flex flex-col w-full animate-in fade-in duration-300">
      {/* Header */}
      <div className="bg-primary text-white p-5 shadow-md flex justify-between items-center rounded-b-[2rem] mb-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{t('dashboard')}</h1>
          <p className="text-primary-foreground/80 mt-1 font-medium">Broker Helper</p>
        </div>
        <div className="flex items-center gap-2 bg-white/20 p-1.5 rounded-full backdrop-blur-sm">
          <Globe size={20} className="ml-2" />
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value as any)}
            className="bg-transparent text-white font-bold text-lg focus:outline-none cursor-pointer pr-2 appearance-none"
          >
            <option value="en" className="text-black">EN</option>
            <option value="hi" className="text-black">HI</option>
            <option value="gu" className="text-black">GU</option>
          </select>
        </div>
      </div>

      <div className="px-5 space-y-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Building size={64} />
            </div>
            <span className="text-gray-500 font-semibold mb-2">{t('totalProperties')}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-gray-900">{stats.properties}</span>
            </div>
            {stats.available > 0 && (
              <span className="text-sm font-bold text-green-600 mt-3 inline-block bg-green-50 px-2.5 py-1 rounded-md self-start">
                {stats.available} {t('available')}
              </span>
            )}
          </div>
          
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Users size={64} />
            </div>
            <span className="text-gray-500 font-semibold mb-2">{t('totalClients')}</span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-gray-900">{stats.clients}</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-700">
              <CalendarCheck size={28} />
            </div>
            <div>
              <span className="block text-blue-900 font-bold text-xl">{stats.todayTasks}</span>
              <span className="block text-blue-700 font-medium">{t('todayTasks')}</span>
            </div>
          </div>
          <Link href="/tasks" className="bg-blue-600 text-white px-5 py-3 rounded-xl font-bold hover:bg-blue-700 active:scale-95 transition-all">
            {t('view')}
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="pt-2">
          <h2 className="text-xl font-bold text-gray-900 mb-4 px-1">{t('quickActions')}</h2>
          <div className="space-y-3">
            <Link href="/properties/add" className="w-full bg-white border border-gray-200 p-4 rounded-2xl flex items-center gap-4 active:bg-gray-50 transition-colors shadow-sm">
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Plus size={24} strokeWidth={3} />
              </div>
              <span className="text-lg font-bold text-gray-800">{t('addProperty')}</span>
            </Link>
            
            <Link href="/clients/add" className="w-full bg-white border border-gray-200 p-4 rounded-2xl flex items-center gap-4 active:bg-gray-50 transition-colors shadow-sm">
              <div className="bg-green-50 p-3 rounded-xl text-green-600">
                <Users size={24} strokeWidth={3} />
              </div>
              <span className="text-lg font-bold text-gray-800">{t('addClient')}</span>
            </Link>
            
            <Link href="/tasks" className="w-full bg-white border border-gray-200 p-4 rounded-2xl flex items-center gap-4 active:bg-gray-50 transition-colors shadow-sm">
              <div className="bg-orange-50 p-3 rounded-xl text-orange-600">
                <CalendarCheck size={24} strokeWidth={3} />
              </div>
              <span className="text-lg font-bold text-gray-800">{t('addTask')}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
