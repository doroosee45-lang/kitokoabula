import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaPlus, FaTrash, FaImage, FaCheckCircle,
  FaExclamationCircle, FaArrowLeft, FaTimes,
  FaListUl, FaUsers, FaMicrochip,
} from 'react-icons/fa';
import { useRealisations } from '../../components/contexts/RealisationContext';

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const CATEGORIES = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'btp',          label: 'BTP' },
  { id: 'transport',    label: 'Transport' },
  { id: 'elevage',      label: 'Élevage' },
  { id: 'pisciculture', label: 'Pisciculture' },
  { id: 'digital',      label: 'Digital' },
];

const STATUTS     = ['Livré', 'En cours', 'En attente', 'Annulé'];
const CURR_YEAR   = new Date().getFullYear();
const YEARS       = Array.from({ length: 10 }, (_, i) => String(CURR_YEAR - i));

const defaultForm = {
  title: '', category: '', secteur: '', client: '', location: '',
  year: String(CURR_YEAR), status: 'En cours', description: '',
  details: [''], technologies: [''], equipe: [''], image: null, images: [],
};

const AddRealisation = () => {
  const navigate          = useNavigate();
  const { addRealisation } = useRealisations();

  const [form, setForm]               = useState(defaultForm);
  const [errors, setErrors]           = useState({});
  const [toast, setToast]             = useState(null);
  const [isSubmitting, setSubmitting] = useState(false);
  const [previewMain, setPreviewMain] = useState(null);
  const [previewGallery, setPreviewGallery] = useState([]);
  const [dragActive, setDragActive]   = useState(false);

  const mainImageRef = useRef();
  const galleryRef   = useRef();
  const unmounted    = useRef(false);
  const toastTimer   = useRef(null);

  const setField = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };
  const setListItem    = (field, i, val) => { const a = [...form[field]]; a[i] = val; setField(field, a); };
  const addListItem    = (field) => setField(field, [...form[field], '']);
  const removeListItem = (field, i) => setField(field, form[field].filter((_, idx) => idx !== i));

  const handleMainImage = async (file) => {
    if (!file) return;
    const b64 = await fileToBase64(file);
    setField('image', b64); setPreviewMain(b64);
  };

  const handleGalleryImages = async (files) => {
    const arr  = Array.from(files).slice(0, 8 - form.images.length);
    const b64s = await Promise.all(arr.map(fileToBase64));
    setField('images', [...form.images, ...b64s]);
    setPreviewGallery(prev => [...prev, ...b64s]);
  };

  const removeGalleryImage = (i) => {
    setField('images', form.images.filter((_, idx) => idx !== i));
    setPreviewGallery(prev => prev.filter((_, idx) => idx !== i));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim())       e.title       = 'Le titre est requis';
    if (!form.category)           e.category    = 'Choisissez une catégorie';
    if (!form.secteur.trim())     e.secteur     = 'Le secteur est requis';
    if (!form.client.trim())      e.client      = 'Le client est requis';
    if (!form.location.trim())    e.location    = 'La localisation est requise';
    if (!form.description.trim()) e.description = 'La description est requise';
    if (!form.image)              e.image       = "L'image principale est requise";
    return e;
  };

  const showToast = (type, message) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    if (unmounted.current) return;
    setToast({ type, message });
    toastTimer.current = setTimeout(() => {
      if (!unmounted.current) setToast(null);
    }, type === 'success' ? 2500 : 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast('error', 'Veuillez corriger les erreurs avant de soumettre.');
      return;
    }
    setSubmitting(true);
    try {
      await addRealisation({
        ...form,
        details:      form.details.filter(d => d.trim()),
        technologies: form.technologies.filter(t => t.trim()),
        equipe:       form.equipe.filter(m => m.trim()),
        images:       form.images.length ? form.images : [form.image],
      });
      // ✅ Navigation immédiate sans setTimeout
      unmounted.current = true;
      navigate('/realisations');
    } catch {
      if (!unmounted.current) {
        setSubmitting(false);
        showToast('error', "Une erreur s'est produite. Réessayez.");
      }
    }
  };

  const handleReset = () => {
    setForm(defaultForm); setErrors({});
    setPreviewMain(null); setPreviewGallery([]);
  };

  return (
    <div className="min-h-screen pt-20 pb-16" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #fafafa 50%, #f0fdf4 100%)' }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner { display:inline-block; width:18px; height:18px; border:3px solid rgba(255,255,255,0.4); border-top-color:white; border-radius:50%; animation:spin 0.7s linear infinite; flex-shrink:0; }
      `}</style>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold text-sm ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            {toast.type === 'success' ? <FaCheckCircle size={18} /> : <FaExclamationCircle size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 max-w-4xl">

        {/* Header */}
        <div className="mb-10">
          <button onClick={() => navigate('/realisations')} className="flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium mb-6 transition-colors">
            <FaArrowLeft /> Retour aux réalisations
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
              <FaPlus className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900">Ajouter une réalisation</h1>
              <p className="text-gray-500 mt-1">Remplissez le formulaire pour publier une nouvelle réalisation</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-8">

            {/* Infos générales */}
            <FormSection title="Informations générales" icon="📋">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <Label text="Titre" required />
                  <input type="text" value={form.title} onChange={e => setField('title', e.target.value)} placeholder="Ex : Tour Horizons" className={iCls(errors.title)} />
                  <FieldError msg={errors.title} />
                </div>
                <div>
                  <Label text="Catégorie" required />
                  <select value={form.category} onChange={e => setField('category', e.target.value)} className={iCls(errors.category)}>
                    <option value="">-- Sélectionner --</option>
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                  <FieldError msg={errors.category} />
                </div>
                <div>
                  <Label text="Secteur" required />
                  <input type="text" value={form.secteur} onChange={e => setField('secteur', e.target.value)} placeholder="Ex : Architecture & BIM" className={iCls(errors.secteur)} />
                  <FieldError msg={errors.secteur} />
                </div>
                <div>
                  <Label text="Client" required />
                  <input type="text" value={form.client} onChange={e => setField('client', e.target.value)} placeholder="Ex : Groupe Horizon" className={iCls(errors.client)} />
                  <FieldError msg={errors.client} />
                </div>
                <div>
                  <Label text="Localisation" required />
                  <input type="text" value={form.location} onChange={e => setField('location', e.target.value)} placeholder="Ex : Kinshasa, DRC" className={iCls(errors.location)} />
                  <FieldError msg={errors.location} />
                </div>
                <div>
                  <Label text="Année" />
                  <select value={form.year} onChange={e => setField('year', e.target.value)} className={iCls()}>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div>
                  <Label text="Statut" />
                  <div className="flex flex-wrap gap-2 mt-1">
                    {STATUTS.map(s => (
                      <button type="button" key={s} onClick={() => setField('status', s)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all ${form.status === s ? statusColor(s) + ' border-transparent shadow scale-105' : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <Label text="Description" required />
                  <textarea value={form.description} onChange={e => setField('description', e.target.value)}
                    rows={4} placeholder="Décrivez la réalisation..." className={iCls(errors.description) + ' resize-none'} />
                  <FieldError msg={errors.description} />
                </div>
              </div>
            </FormSection>

            {/* Détails */}
            <FormSection title="Détails du projet" icon="📌">
              <DynamicList items={form.details} placeholder={i => `Détail ${i+1}`}
                onSet={(i,v) => setListItem('details',i,v)} onAdd={() => addListItem('details')}
                onRemove={i => removeListItem('details',i)} icon="•" iconColor="text-blue-500" addLabel="Ajouter un détail" />
            </FormSection>

            {/* Technologies */}
            <FormSection title="Technologies" icon={<FaMicrochip />}>
              <DynamicList items={form.technologies} placeholder={i => `Technologie ${i+1}`}
                onSet={(i,v) => setListItem('technologies',i,v)} onAdd={() => addListItem('technologies')}
                onRemove={i => removeListItem('technologies',i)} icon="⚙" iconColor="text-purple-500" addLabel="Ajouter une technologie" />
            </FormSection>

            {/* Équipe */}
            <FormSection title="Équipe projet" icon={<FaUsers />}>
              <DynamicList items={form.equipe} placeholder={i => `Membre ${i+1}`}
                onSet={(i,v) => setListItem('equipe',i,v)} onAdd={() => addListItem('equipe')}
                onRemove={i => removeListItem('equipe',i)} icon="👤" iconColor="text-green-500" addLabel="Ajouter un membre" />
            </FormSection>

            {/* Images */}
            <FormSection title="Images" icon="🖼️">
              <Label text="Image principale" required />
              <div onDragOver={e => { e.preventDefault(); setDragActive(true); }}
                onDragLeave={() => setDragActive(false)}
                onDrop={e => { e.preventDefault(); setDragActive(false); handleMainImage(e.dataTransfer.files[0]); }}
                onClick={() => mainImageRef.current?.click()}
                className={`mb-2 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${dragActive ? 'border-purple-500 bg-purple-50' : errors.image ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-purple-400 hover:bg-purple-50'}`}>
                {previewMain ? (
                  <div className="relative">
                    <img src={previewMain} alt="Aperçu" className="w-full h-64 object-cover rounded-2xl" />
                    <button type="button" onClick={e => { e.stopPropagation(); setPreviewMain(null); setField('image', null); }}
                      className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-red-100">
                      <FaTimes size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-14 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mb-4">
                      <FaImage className="text-purple-500" size={26} />
                    </div>
                    <p className="text-gray-700 font-semibold">Glissez une image ou cliquez</p>
                    <p className="text-gray-400 text-xs mt-1">PNG, JPG, WEBP</p>
                  </div>
                )}
              </div>
              <input ref={mainImageRef} type="file" accept="image/*" className="hidden" onChange={e => handleMainImage(e.target.files[0])} />
              <FieldError msg={errors.image} />

              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Galerie <span className="text-gray-400 font-normal text-xs">(optionnel · max 8)</span></label>
                <div className="grid grid-cols-4 gap-3">
                  {previewGallery.map((img, i) => (
                    <div key={i} className="relative group aspect-square">
                      <img src={img} alt="" className="w-full h-full object-cover rounded-xl" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                        <button type="button" onClick={() => removeGalleryImage(i)} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-100">
                          <FaTimes size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {previewGallery.length < 8 && (
                    <button type="button" onClick={() => galleryRef.current?.click()}
                      className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-purple-400 hover:text-purple-500 transition-all">
                      <FaPlus size={18} /><span className="text-xs mt-1">Ajouter</span>
                    </button>
                  )}
                </div>
                <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handleGalleryImages(e.target.files)} />
              </div>
            </FormSection>

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <button type="button" onClick={handleReset}
                className="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:border-red-400 hover:text-red-500 hover:bg-red-50 transition-all">
                Réinitialiser
              </button>
              {/* ✅ Spinner CSS pur — pas de SVG React */}
              <button type="submit" disabled={isSubmitting}
                className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold text-white shadow-xl flex items-center justify-center gap-3 transition-all ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed bg-gradient-to-r from-blue-600 to-purple-600' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                }`}>
                {isSubmitting ? <><span className="spinner" />Publication...</> : 'Publier la réalisation'}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
};

// ── Sub-components ────────────────────────────────────────────
const FormSection = ({ title, icon, children }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
      <span className="text-2xl">{icon}</span>{title}
    </h2>
    {children}
  </div>
);

const DynamicList = ({ items, placeholder, onSet, onAdd, onRemove, icon, iconColor, addLabel, max = 10 }) => (
  <div>
    <div className="space-y-3">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <span className={`${iconColor} font-bold text-lg w-5 text-center`}>{icon}</span>
          <input type="text" value={item} onChange={e => onSet(i, e.target.value)} placeholder={placeholder(i)} className={iCls() + ' flex-1'} />
          {items.length > 1 && (
            <button type="button" onClick={() => onRemove(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
              <FaTrash size={14} />
            </button>
          )}
        </div>
      ))}
    </div>
    {items.length < max && (
      <button type="button" onClick={onAdd} className="mt-4 flex items-center gap-2 text-purple-600 hover:text-purple-800 font-medium text-sm">
        <FaListUl /> {addLabel}
      </button>
    )}
  </div>
);

const Label      = ({ text, required }) => <label className="block text-sm font-semibold text-gray-700 mb-2">{text} {required && <span className="text-red-500">*</span>}</label>;
const FieldError = ({ msg }) => msg ? <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12}/>{msg}</p> : null;
const iCls       = (error) => `w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:ring-0 ${error ? 'border-red-400' : 'border-gray-200 focus:border-purple-500'}`;
const statusColor = (s) => { switch(s) { case 'Livré': return 'bg-green-100 text-green-700'; case 'En cours': return 'bg-yellow-100 text-yellow-700'; case 'En attente': return 'bg-gray-100 text-gray-600'; case 'Annulé': return 'bg-red-100 text-red-600'; default: return 'bg-blue-100 text-blue-700'; } };

export default AddRealisation;