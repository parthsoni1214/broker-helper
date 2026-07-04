import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useLanguage } from "@/lib/i18n";
import { getProperties, saveProperty, Property, generateId } from "@/lib/storage";
import { ArrowLeft, Save, Upload, X, Video } from "lucide-react";

export default function PropertyForm() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const isEditing = !!id && id !== "add";

  const [formData, setFormData] = useState<Partial<Property>>({
    name: "", area: "", society: "", address: "", rent: 0, deposit: 0,
    bhk: "1BHK", tenantType: "Family", ownerName: "", ownerPhone: "",
    status: "Available", notes: "", photos: [], videos: []
  });

  useEffect(() => {
    if (isEditing) {
      const prop = getProperties().find(p => p.id === id);
      if (prop) setFormData(prop);
    }
  }, [id, isEditing]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: e.target.type === 'number' ? Number(value) : value
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    Array.from(e.target.files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          photos: [...(prev.photos || []), reader.result as string]
        }));
      };
      reader.readAsDataURL(file);
    });
    // Reset input so same file can be re-selected
    e.target.value = "";
  };

  const removePhoto = (index: number) => {
    setFormData(prev => ({
      ...prev,
      photos: prev.photos?.filter((_, i) => i !== index)
    }));
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    Array.from(e.target.files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          videos: [...(prev.videos || []), reader.result as string]
        }));
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const removeVideo = (index: number) => {
    setFormData(prev => ({
      ...prev,
      videos: prev.videos?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const property: Property = {
      ...(formData as Property),
      id: isEditing ? (id as string) : generateId(),
      createdAt: formData.createdAt || new Date().toISOString()
    };
    saveProperty(property);
    setLocation(isEditing ? `/properties/${id}` : "/properties");
  };

  const inputClass = "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-4 text-lg font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent focus:bg-white transition-all";
  const labelClass = "block text-sm font-bold text-gray-700 mb-2 ml-1";

  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      <div className="bg-white border-b border-gray-200 p-4 sticky top-0 z-20 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.history.back()}
            className="p-3 -ml-2 rounded-full hover:bg-gray-100 text-gray-700 active:bg-gray-200 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-gray-900">
            {isEditing ? t('edit') : t('addProperty')}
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

      <form onSubmit={handleSubmit} className="p-5 space-y-6 pb-24">
        {/* Basic Info */}
        <div>
          <label className={labelClass}>{t('propertyName')} *</label>
          <input required type="text" name="name" value={formData.name} onChange={handleChange} className={inputClass} placeholder="e.g. Sunrise Apartment 402" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>{t('area')} *</label>
            <input required type="text" name="area" value={formData.area} onChange={handleChange} className={inputClass} placeholder="e.g. Vesu" />
          </div>
          <div>
            <label className={labelClass}>{t('society')}</label>
            <input type="text" name="society" value={formData.society} onChange={handleChange} className={inputClass} />
          </div>
        </div>

        <div>
          <label className={labelClass}>{t('fullAddress')}</label>
          <textarea name="address" value={formData.address} onChange={handleChange} className={`${inputClass} min-h-[100px] resize-none`} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>{t('rent')}</label>
            <input type="number" name="rent" value={formData.rent || ''} onChange={handleChange} className={inputClass} placeholder="₹" />
          </div>
          <div>
            <label className={labelClass}>{t('deposit')}</label>
            <input type="number" name="deposit" value={formData.deposit || ''} onChange={handleChange} className={inputClass} placeholder="₹" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>{t('bhk')}</label>
            <select name="bhk" value={formData.bhk} onChange={handleChange} className={inputClass}>
              <option value="Studio">Studio</option>
              <option value="1BHK">1 BHK</option>
              <option value="2BHK">2 BHK</option>
              <option value="3BHK">3 BHK</option>
              <option value="4BHK">4 BHK</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>{t('status')}</label>
            <select name="status" value={formData.status} onChange={handleChange} className={inputClass}>
              <option value="Available">{t('available')}</option>
              <option value="Booked">{t('booked')}</option>
              <option value="Rented">{t('rented')}</option>
            </select>
          </div>
        </div>

        {/* Tenant Type */}
        <div>
          <label className={labelClass}>{t('tenantType')}</label>
          <div className="flex p-1 bg-gray-100 rounded-xl">
            {(['Family', 'Bachelor', 'Both'] as const).map(type => (
              <label
                key={type}
                className={`flex-1 text-center py-3 rounded-lg font-bold text-sm cursor-pointer transition-colors ${formData.tenantType === type ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'}`}
              >
                <input type="radio" name="tenantType" value={type} checked={formData.tenantType === type} onChange={handleChange} className="hidden" />
                {t(type.toLowerCase() as any)}
              </label>
            ))}
          </div>
        </div>

        {/* Owner Details */}
        <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 space-y-4">
          <h3 className="font-bold text-blue-900 text-lg">{t('ownerDetails')}</h3>
          <div>
            <label className={labelClass}>{t('ownerName')} *</label>
            <input required type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>{t('ownerPhone')} *</label>
            <input required type="tel" name="ownerPhone" value={formData.ownerPhone} onChange={handleChange} className={inputClass} />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className={labelClass}>{t('notes')}</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} className={`${inputClass} min-h-[120px] resize-none`} placeholder="Furnished? East facing? Parking available?" />
        </div>

        {/* Photo Upload */}
        <div>
          <label className={labelClass}>{t('photos')}</label>
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:bg-gray-50 transition-colors">
            <input type="file" multiple accept="image/*" onChange={handlePhotoUpload} className="hidden" id="photo-upload" />
            <label htmlFor="photo-upload" className="cursor-pointer flex flex-col items-center">
              <div className="bg-primary/10 p-4 rounded-full text-primary mb-3">
                <Upload size={24} />
              </div>
              <span className="font-bold text-gray-700">{t('tapUploadPhotos')}</span>
              <span className="text-xs text-gray-400 mt-1">JPG, PNG, HEIC</span>
            </label>
          </div>

          {formData.photos && formData.photos.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mt-4">
              {formData.photos.map((photo, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-gray-200">
                  <img src={photo} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    className="absolute top-1 right-1 bg-black/70 text-white rounded-full min-w-[36px] min-h-[36px] flex items-center justify-center"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Video Upload */}
        <div>
          <label className={labelClass}>{t('videos')}</label>
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:bg-gray-50 transition-colors">
            <input type="file" multiple accept="video/*" onChange={handleVideoUpload} className="hidden" id="video-upload" />
            <label htmlFor="video-upload" className="cursor-pointer flex flex-col items-center">
              <div className="bg-purple-50 p-4 rounded-full text-purple-600 mb-3">
                <Video size={24} />
              </div>
              <span className="font-bold text-gray-700">{t('tapUploadVideos')}</span>
              <span className="text-xs text-gray-400 mt-1">MP4, MOV</span>
            </label>
          </div>

          {formData.videos && formData.videos.length > 0 && (
            <div className="space-y-3 mt-4">
              {formData.videos.map((video, i) => (
                <div key={i} className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden">
                  <video
                    src={video}
                    controls
                    className="w-full max-h-48 bg-black"
                    preload="metadata"
                  />
                  <div className="flex items-center justify-between px-3 py-2">
                    <span className="text-sm text-gray-600 font-medium">Video {i + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeVideo(i)}
                      className="text-red-500 rounded-lg hover:bg-red-50 min-w-[44px] min-h-[44px] flex items-center justify-center"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
