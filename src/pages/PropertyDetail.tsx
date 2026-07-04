import { useState, useEffect } from "react";
import { useParams, Link, useLocation } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { getProperties, deleteProperty, Property } from "@/lib/storage";
import { ArrowLeft, Phone, MessageCircle, Map, Share2, Pencil, Trash2, MapPin, Building, Info, User, Video } from "lucide-react";
import ConfirmDialog from "@/components/ConfirmDialog";

export default function PropertyDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const [property, setProperty] = useState<Property | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      const prop = getProperties().find(p => p.id === id);
      if (prop) setProperty(prop);
      else setLocation("/properties");
    }
  }, [id, setLocation]);

  if (!property) return null;

  const handleDelete = () => {
    deleteProperty(property.id);
    setLocation("/properties");
  };

  const getStatusColor = (status: string) => {
    if (status === 'Available') return 'bg-green-500';
    if (status === 'Booked') return 'bg-orange-500';
    return 'bg-red-500';
  };

  const shareText = `*${property.name}*\n${property.bhk} in ${property.area}${property.society ? `, ${property.society}` : ''}\nRent: ₹${property.rent?.toLocaleString('en-IN')} | Deposit: ₹${property.deposit?.toLocaleString('en-IN')}\nStatus: ${property.status}${property.address ? `\nAddress: ${property.address}` : ''}${property.notes ? `\nNotes: ${property.notes}` : ''}`;

  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-50 pb-24">
      {/* Sticky Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-20 flex items-center justify-between shadow-sm">
        <button
          onClick={() => window.history.back()}
          className="p-3 -ml-2 rounded-full hover:bg-gray-100 text-gray-700 min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-2">
          <Link
            href={`/properties/${property.id}/edit`}
            className="p-3 text-gray-600 hover:bg-gray-100 rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <Pencil size={22} />
          </Link>
          <button
            onClick={() => setIsDeleteDialogOpen(true)}
            className="p-3 text-red-600 hover:bg-red-50 rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <Trash2 size={22} />
          </button>
        </div>
      </div>

      {/* Photo Gallery */}
      {property.photos && property.photos.length > 0 && (
        <div className="w-full bg-black relative">
          <div className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar" style={{ scrollbarWidth: 'none' }}>
            {property.photos.map((photo, i) => (
              <img
                key={i}
                src={photo}
                alt={`Photo ${i + 1}`}
                className="w-full h-64 object-cover snap-center shrink-0 cursor-pointer"
                onClick={() => setLightboxPhoto(photo)}
              />
            ))}
          </div>
          <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-bold">
            {property.photos.length} {t('photos')}
          </div>
        </div>
      )}

      {/* Title + Price */}
      <div className="p-5 bg-white mb-2 shadow-sm relative">
        <div className={`absolute top-0 right-0 w-32 h-32 opacity-5 pointer-events-none`}>
          <Building size={128} className="translate-x-4 -translate-y-4 text-blue-600" />
        </div>

        <div className="flex items-center gap-3 mb-2 flex-wrap">
          <span className={`px-3 py-1.5 rounded-lg text-sm font-bold text-white shadow-sm ${getStatusColor(property.status)}`}>
            {t(property.status.toLowerCase() as any)}
          </span>
          <span className="bg-gray-100 text-gray-800 px-3 py-1.5 rounded-lg text-sm font-bold border border-gray-200">
            {property.bhk}
          </span>
          <span className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm font-semibold border border-gray-200">
            {t(property.tenantType.toLowerCase() as any)}
          </span>
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-2 leading-tight">{property.name}</h1>
        <p className="text-gray-500 font-medium flex items-center gap-2 text-base mb-5">
          <MapPin size={18} className="text-gray-400 shrink-0" />
          {property.society ? `${property.society}, ` : ''}{property.area}
        </p>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
            <span className="text-blue-700 text-sm font-semibold mb-1 block">{t('rent')}</span>
            <span className="text-2xl font-black text-blue-900">₹{property.rent?.toLocaleString('en-IN') || '0'}</span>
            <span className="text-xs text-blue-600 font-medium">/month</span>
          </div>
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <span className="text-gray-500 text-sm font-semibold mb-1 block">{t('deposit')}</span>
            <span className="text-2xl font-black text-gray-900">₹{property.deposit?.toLocaleString('en-IN') || '0'}</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="p-5 bg-white mb-2 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900 text-xl border-b border-gray-100 pb-3 flex items-center gap-2">
          <Info size={20} className="text-primary" /> {t('details')}
        </h3>

        {property.address && (
          <div>
            <span className="block text-gray-500 text-sm font-semibold mb-1">{t('fullAddress')}</span>
            <span className="block text-gray-900 font-medium text-base leading-relaxed">{property.address}</span>
          </div>
        )}

        {property.notes && (
          <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
            <span className="block text-yellow-800 text-sm font-bold mb-1">{t('notes')}</span>
            <span className="block text-yellow-900 text-base">{property.notes}</span>
          </div>
        )}
      </div>

      {/* Videos */}
      {property.videos && property.videos.length > 0 && (
        <div className="p-5 bg-white mb-2 shadow-sm space-y-4">
          <h3 className="font-bold text-gray-900 text-xl border-b border-gray-100 pb-3 flex items-center gap-2">
            <Video size={20} className="text-purple-600" /> {t('videos')}
          </h3>
          <div className="space-y-4">
            {property.videos.map((video, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-gray-200 bg-black">
                <video
                  src={video}
                  controls
                  playsInline
                  className="w-full max-h-56"
                  preload="metadata"
                />
                <div className="bg-gray-50 px-3 py-2">
                  <span className="text-sm text-gray-600 font-medium">Video {i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Owner Info */}
      <div className="p-5 bg-white mb-2 shadow-sm space-y-4">
        <h3 className="font-bold text-gray-900 text-xl border-b border-gray-100 pb-3 flex items-center gap-2">
          <User size={20} className="text-primary" /> {t('ownerInfo')}
        </h3>
        <div>
          <span className="block text-gray-900 font-bold text-xl mb-0.5">{property.ownerName}</span>
          <span className="block text-gray-600 font-medium text-lg">{property.ownerPhone}</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <a
            href={`tel:${property.ownerPhone}`}
            className="flex flex-col items-center justify-center bg-blue-50 text-blue-700 py-4 rounded-2xl font-bold text-lg active:bg-blue-100 transition-colors border border-blue-100 min-h-[80px]"
          >
            <Phone size={24} className="mb-1.5" />
            {t('call')}
          </a>
          <a
            href={`https://wa.me/91${property.ownerPhone.replace(/\D/g, '').replace(/^0/, '')}`}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col items-center justify-center bg-green-50 text-green-700 py-4 rounded-2xl font-bold text-lg active:bg-green-100 transition-colors border border-green-100 min-h-[80px]"
          >
            <MessageCircle size={24} className="mb-1.5" />
            {t('whatsapp')}
          </a>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 grid gap-3">
        {property.address && (
          <a
            href={`https://www.google.com/maps/search/${encodeURIComponent(property.address)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full bg-white border-2 border-gray-200 text-gray-800 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 active:bg-gray-50 min-h-[60px]"
          >
            <Map size={24} className="text-blue-500" />
            {t('viewOnMap')}
          </a>
        )}
        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noreferrer"
          className="w-full bg-white border-2 border-gray-200 text-gray-800 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 active:bg-gray-50 min-h-[60px]"
        >
          <Share2 size={24} className="text-green-500" />
          {t('shareOnWhatsapp')}
        </a>
      </div>

      {/* Confirm Delete */}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title={t('deleteProperty')}
        message={`${t('areYouSure')} "${property.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />

      {/* Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-4 right-4 text-white bg-white/20 p-3 rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <ArrowLeft size={20} className="rotate-[135deg]" />
          </button>
          <img
            src={lightboxPhoto}
            alt="Full view"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
