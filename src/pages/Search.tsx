import { useState, useMemo } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { getProperties, getClients } from "@/lib/storage";
import { Search as SearchIcon, Building, Users, MapPin, Phone } from "lucide-react";

export default function Search() {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");

  const properties = useMemo(() => getProperties(), []);
  const clients = useMemo(() => getClients(), []);

  const searchResults = useMemo(() => {
    if (!query.trim()) return { properties: [], clients: [] };
    
    const lowerQ = query.toLowerCase();
    
    const matchedProps = properties.filter(p => 
      p.name.toLowerCase().includes(lowerQ) ||
      p.area.toLowerCase().includes(lowerQ) ||
      (p.society && p.society.toLowerCase().includes(lowerQ)) ||
      p.ownerName.toLowerCase().includes(lowerQ) ||
      p.ownerPhone.includes(lowerQ) ||
      p.bhk.toLowerCase().includes(lowerQ) ||
      (p.address && p.address.toLowerCase().includes(lowerQ))
    );

    const matchedClients = clients.filter(c => 
      c.name.toLowerCase().includes(lowerQ) ||
      c.phone.includes(lowerQ) ||
      (c.preferredArea && c.preferredArea.toLowerCase().includes(lowerQ)) ||
      c.bhk.toLowerCase().includes(lowerQ)
    );

    return { properties: matchedProps, clients: matchedClients };
  }, [query, properties, clients]);

  return (
    <div className="flex flex-col w-full h-full pb-8">
      <div className="bg-primary p-5 sticky top-0 z-10 rounded-b-[1.5rem] shadow-sm mb-4">
        <h1 className="text-2xl font-extrabold text-white mb-4">{t('search')}</h1>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-500">
            <SearchIcon size={24} />
          </div>
          <input 
            type="search" 
            autoFocus
            placeholder={t('searchPlaceholder')} 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 text-xl font-bold text-gray-900 focus:outline-none shadow-sm"
          />
        </div>
      </div>

      <div className="px-4 space-y-6">
        {!query.trim() && (
          <div className="text-center py-12 text-gray-400">
            <SearchIcon size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium">{t('searchHint')}</p>
          </div>
        )}

        {query.trim() && searchResults.properties.length === 0 && searchResults.clients.length === 0 && (
          <div className="text-center py-12 text-gray-500 font-bold text-lg">
            {t('noResultsFound')} "{query}"
          </div>
        )}

        {searchResults.properties.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Building size={20} className="text-primary" /> {t('properties')} ({searchResults.properties.length})
            </h2>
            <div className="space-y-3">
              {searchResults.properties.map(p => (
                <Link key={p.id} href={`/properties/${p.id}`} className="block bg-white p-4 rounded-2xl border border-gray-200 shadow-sm active:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{p.name}</h3>
                      <p className="text-gray-500 text-sm flex items-center gap-1"><MapPin size={14}/> {p.area}</p>
                    </div>
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-bold">{p.bhk}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">{p.ownerName}</span>
                    <span className="font-black text-gray-900">₹{p.rent.toLocaleString('en-IN')}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {searchResults.clients.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2 mt-2">
              <Users size={20} className="text-green-600" /> {t('clients')} ({searchResults.clients.length})
            </h2>
            <div className="space-y-3">
              {searchResults.clients.map(c => (
                <Link key={c.id} href={`/clients/${c.id}/edit`} className="block bg-white p-4 rounded-2xl border border-gray-200 shadow-sm active:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1">{c.name}</h3>
                      <p className="text-gray-500 text-sm flex items-center gap-1"><Phone size={14}/> {c.phone}</p>
                    </div>
                    <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs font-bold">{c.bhk}</span>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-sm font-medium text-gray-500 block mb-0.5">{t('lookingForLabel')}: {c.preferredArea || 'Any'}</span>
                    <span className="font-black text-gray-900 block">{t('budgetLabel')}: ₹{c.budget?.toLocaleString('en-IN') || '-'}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
