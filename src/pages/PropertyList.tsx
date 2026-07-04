import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { getProperties, Property } from "@/lib/storage";
import { MapPin, Plus, Filter } from "lucide-react";

export default function PropertyList() {
  const { t } = useLanguage();
  const [properties, setProperties] = useState<Property[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [filterBhk, setFilterBhk] = useState<string>("All");

  useEffect(() => {
    setProperties(getProperties());
  }, []);

  const filteredProps = properties.filter(p => {
    const statusMatch = filterStatus === "All" || p.status === filterStatus;
    const bhkMatch = filterBhk === "All" || p.bhk === filterBhk;
    return statusMatch && bhkMatch;
  });

  const getStatusColor = (status: string) => {
    if (status === 'Available') return 'bg-green-100 text-green-800 border-green-200';
    if (status === 'Booked') return 'bg-orange-100 text-orange-800 border-orange-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const bhkOptions = ["All", "Studio", "1BHK", "2BHK", "3BHK", "4BHK"];

  return (
    <div className="flex flex-col w-full h-full pb-8">
      <div className="bg-white p-4 sticky top-0 z-10 border-b border-gray-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-extrabold text-gray-900">{t('properties')}</h1>
          <Link
            href="/properties/add"
            className="bg-primary text-white p-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 active:scale-95 transition-transform shadow-sm min-w-[44px] min-h-[44px] justify-center"
          >
            <Plus size={20} strokeWidth={3} />
          </Link>
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar mb-2">
          <Filter size={18} className="text-gray-400 shrink-0 mr-1" />
          {["All", "Available", "Booked", "Rented"].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap border transition-colors ${
                filterStatus === status
                  ? 'bg-primary text-white border-primary'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {status === "All" ? "All" : t(status.toLowerCase() as any)}
            </button>
          ))}
        </div>

        {/* BHK filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-gray-400 text-xs font-bold shrink-0 mr-1 uppercase tracking-wide">{t('bhkFilter')}</span>
          {bhkOptions.map(bhk => (
            <button
              key={bhk}
              onClick={() => setFilterBhk(bhk)}
              className={`px-3 py-1.5 rounded-full font-bold text-xs whitespace-nowrap border transition-colors ${
                filterBhk === bhk
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }`}
            >
              {bhk}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {filteredProps.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin size={32} className="text-gray-400" />
            </div>
            <p className="text-xl text-gray-500 font-semibold">{t('noProperties')}</p>
          </div>
        ) : (
          filteredProps.map(p => (
            <Link key={p.id} href={`/properties/${p.id}`} className="block">
              <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm active:bg-gray-50 transition-colors relative overflow-hidden">
                {p.photos && p.photos.length > 0 && (
                  <img
                    src={p.photos[0]}
                    alt={p.name}
                    className="w-full h-36 object-cover rounded-xl mb-3"
                  />
                )}
                <div className="flex justify-between items-start mb-3">
                  <div className="pr-24">
                    <h3 className="text-xl font-bold text-gray-900 leading-tight mb-1">{p.name}</h3>
                    <p className="text-gray-500 font-medium flex items-center gap-1.5 text-sm">
                      <MapPin size={16} />
                      {p.society ? `${p.society}, ` : ''}{p.area}
                    </p>
                  </div>
                  <span className={`absolute top-4 right-4 px-3 py-1.5 rounded-lg text-sm font-bold border ${getStatusColor(p.status)}`}>
                    {t(p.status.toLowerCase() as any) || p.status}
                  </span>
                </div>

                <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100">
                  <div className="bg-gray-50 px-3 py-2 rounded-xl border border-gray-100 font-bold text-gray-700">
                    {p.bhk}
                  </div>
                  <div className="bg-gray-50 px-3 py-2 rounded-xl border border-gray-100 font-bold text-gray-600 text-sm">
                    {t(p.tenantType.toLowerCase() as any)}
                  </div>
                  <div className="text-lg font-black text-gray-900 ml-auto">
                    ₹{p.rent.toLocaleString('en-IN')}
                    <span className="text-xs text-gray-500 font-medium ml-1">/mo</span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
