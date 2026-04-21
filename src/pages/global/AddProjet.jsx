import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaPlus,
  FaTrash,
  FaImage,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowLeft,
  FaTimes,
  FaListUl,
} from 'react-icons/fa';
import { useProjects } from '../../components/contexts/ProjectContext';

const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const CATEGORIES = [
  { id: 'architecture', label: 'Architecture' },
  { id: 'btp', label: 'BTP' },
  { id: 'transport', label: 'Transport' },
  { id: 'elevage', label: 'Élevage' },
  { id: 'pisciculture', label: 'Pisciculture' },
];

const STATUTS = ['Terminé', 'En cours', 'En attente', 'Annulé'];
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 10 }, (_, i) => String(CURRENT_YEAR - i));

const defaultForm = {
  title: '', category: '', sector: '', location: '',
  year: String(CURRENT_YEAR), status: 'En cours',
  description: '', details: [''], image: null, images: [],
};

const AddProjet = () => {
  const navigate = useNavigate();
  const { addProject } = useProjects();

  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewMain, setPreviewMain] = useState(null);
  const [previewGallery, setPreviewGallery] = useState([]);
  const [dragActive, setDragActive] = useState(false);

  const mainImageRef = useRef();
  const galleryRef = useRef();

  const set = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };

  const setDetail = (i, value) => {
    const updated = [...form.details];
    updated[i] = value;
    set('details', updated);
  };
  const addDetail = () => set('details', [...form.details, '']);
  const removeDetail = (i) => set('details', form.details.filter((_, idx) => idx !== i));

  const handleMainImage = async (file) => {
    if (!file) return;
    const b64 = await fileToBase64(file);
    set('image', b64);
    setPreviewMain(b64);
  };

  const handleMainDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleMainImage(file);
  };

  const handleGalleryImages = async (files) => {
    const arr = Array.from(files).slice(0, 8 - form.images.length);
    const b64s = await Promise.all(arr.map(fileToBase64));
    set('images', [...form.images, ...b64s]);
    setPreviewGallery(prev => [...prev, ...b64s]);
  };

  const removeGalleryImage = (i) => {
    set('images', form.images.filter((_, idx) => idx !== i));
    setPreviewGallery(prev => prev.filter((_, idx) => idx !== i));
  };

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Le titre est requis';
    if (!form.category) e.category = 'Choisissez une catégorie';
    if (!form.sector.trim()) e.sector = 'Le secteur est requis';
    if (!form.location.trim()) e.location = 'La localisation est requise';
    if (!form.description.trim()) e.description = 'La description est requise';
    if (!form.image) e.image = "L'image principale est requise";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setToast({ type: 'error', message: 'Veuillez corriger les erreurs avant de soumettre.' });
      setTimeout(() => setToast(null), 4000);
      return;
    }
    setIsSubmitting(true);
    try {
      addProject({
        ...form,
        details: form.details.filter(d => d.trim()),
        images: form.images.length ? form.images : [form.image],
      });
      setToast({ type: 'success', message: 'Projet ajouté avec succès !' });
      setTimeout(() => { setToast(null); navigate('/projets'); }, 2000);
    } catch {
      setToast({ type: 'error', message: "Une erreur s'est produite. Réessayez." });
      setTimeout(() => setToast(null), 4000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(defaultForm);
    setErrors({});
    setPreviewMain(null);
    setPreviewGallery([]);
  };

  return (
    <div className="min-h-screen pt-20 pb-16" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #fafafa 60%, #e8f5e9 100%)' }}>

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold text-sm ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}
          >
            {toast.type === 'success' ? <FaCheckCircle size={18} /> : <FaExclamationCircle size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 max-w-4xl">

        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
          <button onClick={() => navigate('/projets')} className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-6 transition-colors">
            <FaArrowLeft /> Retour aux projets
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg">
              <FaPlus className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Ajouter un projet</h1>
              <p className="text-gray-500 mt-1">Remplissez le formulaire pour publier un nouveau projet</p>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-8">

            {/* Informations générales */}
            <FormSection title="Informations générales" icon="📋" delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Titre du projet <span className="text-red-500">*</span></label>
                  <input type="text" value={form.title} onChange={e => set('title', e.target.value)} placeholder="Ex : Tour Horizons" className={inputClass(errors.title)} />
                  <FieldError msg={errors.title} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie <span className="text-red-500">*</span></label>
                  <select value={form.category} onChange={e => set('category', e.target.value)} className={inputClass(errors.category)}>
                    <option value="">-- Sélectionner --</option>
                    {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
                  </select>
                  <FieldError msg={errors.category} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Secteur <span className="text-red-500">*</span></label>
                  <input type="text" value={form.sector} onChange={e => set('sector', e.target.value)} placeholder="Ex : Architecture & BIM" className={inputClass(errors.sector)} />
                  <FieldError msg={errors.sector} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Localisation <span className="text-red-500">*</span></label>
                  <input type="text" value={form.location} onChange={e => set('location', e.target.value)} placeholder="Ex : Paris, France" className={inputClass(errors.location)} />
                  <FieldError msg={errors.location} />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Année</label>
                  <select value={form.year} onChange={e => set('year', e.target.value)} className={inputClass()}>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Statut</label>
                  <div className="flex flex-wrap gap-2">
                    {STATUTS.map(s => (
                      <button type="button" key={s} onClick={() => set('status', s)}
                        className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-200 ${form.status === s ? statusColors(s) + ' border-transparent shadow-md scale-105' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description <span className="text-red-500">*</span></label>
                <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4} placeholder="Décrivez le projet en quelques phrases..." className={inputClass(errors.description) + ' resize-none'} />
                <div className="flex justify-between">
                  <FieldError msg={errors.description} />
                  <span className="text-xs text-gray-400 mt-1">{form.description.length} caractères</span>
                </div>
              </div>
            </FormSection>

            {/* Détails techniques */}
            <FormSection title="Détails techniques" icon="📌" delay={0.2}>
              <p className="text-sm text-gray-500 mb-4">Ajoutez des points clés (surface, budget, certification…)</p>
              <div className="space-y-3">
                {form.details.map((detail, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3">
                    <span className="text-blue-400 font-bold text-lg">•</span>
                    <input type="text" value={detail} onChange={e => setDetail(i, e.target.value)} placeholder={`Détail ${i + 1}`} className={inputClass() + ' flex-1'} />
                    {form.details.length > 1 && (
                      <button type="button" onClick={() => removeDetail(i)} className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <FaTrash size={14} />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
              {form.details.length < 10 && (
                <button type="button" onClick={addDetail} className="mt-4 flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors">
                  <FaListUl /> Ajouter un détail
                </button>
              )}
            </FormSection>

            {/* Images */}
            <FormSection title="Images" icon="🖼️" delay={0.3}>
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">Image principale <span className="text-red-500">*</span></label>
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={handleMainDrop}
                  onClick={() => mainImageRef.current?.click()}
                  className={`relative border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${dragActive ? 'border-blue-500 bg-blue-50 scale-[1.01]' : errors.image ? 'border-red-400 bg-red-50' : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'}`}
                >
                  {previewMain ? (
                    <div className="relative">
                      <img src={previewMain} alt="Aperçu" className="w-full h-64 object-cover rounded-2xl" />
                      <button type="button" onClick={(e) => { e.stopPropagation(); setPreviewMain(null); set('image', null); }} className="absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-red-100 transition-colors">
                        <FaTimes className="text-gray-700" size={14} />
                      </button>
                      <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                        <FaCheckCircle size={10} /> Image sélectionnée
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
                      <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mb-4">
                        <FaImage className="text-blue-500" size={26} />
                      </div>
                      <p className="text-gray-700 font-semibold mb-1">Glissez une image ici</p>
                      <p className="text-gray-400 text-sm">ou cliquez pour parcourir</p>
                      <p className="text-gray-400 text-xs mt-2">PNG, JPG, WEBP · Max 10 Mo</p>
                    </div>
                  )}
                </div>
                <input ref={mainImageRef} type="file" accept="image/*" className="hidden" onChange={e => handleMainImage(e.target.files[0])} />
                <FieldError msg={errors.image} />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Galerie <span className="text-gray-400 font-normal text-xs">(optionnel · max 8 images)</span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {previewGallery.map((img, i) => (
                    <div key={i} className="relative group aspect-square">
                      <img src={img} alt={`Galerie ${i + 1}`} className="w-full h-full object-cover rounded-xl" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                        <button type="button" onClick={() => removeGalleryImage(i)} className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-red-100">
                          <FaTimes size={12} className="text-gray-700" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {previewGallery.length < 8 && (
                    <button type="button" onClick={() => galleryRef.current?.click()} className="aspect-square border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-blue-400 hover:text-blue-500 transition-all">
                      <FaPlus size={18} />
                      <span className="text-xs mt-1">Ajouter</span>
                    </button>
                  )}
                </div>
                <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handleGalleryImages(e.target.files)} />
              </div>
            </FormSection>

            {/* Boutons */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <button type="button" onClick={handleReset} className="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:border-red-400 hover:text-red-500 hover:bg-red-50 transition-all duration-300">
                Réinitialiser
              </button>
              <motion.button type="submit" disabled={isSubmitting} whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }}
                className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold text-white shadow-xl transition-all duration-300 flex items-center justify-center gap-3 ${isSubmitting ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>
                {isSubmitting ? (
                  <><svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" /></svg>Publication en cours...</>
                ) : (
                  <><FaPlus />Publier le projet</>
                )}
              </motion.button>
            </motion.div>

          </div>
        </form>
      </div>
    </div>
  );
};

const FormSection = ({ title, icon, children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
      <span className="text-2xl">{icon}</span>{title}
    </h2>
    {children}
  </motion.div>
);

const FieldError = ({ msg }) => msg ? (
  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1"><FaExclamationCircle size={12} /> {msg}</p>
) : null;

const inputClass = (error) =>
  `w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:ring-0 ${error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'}`;

const statusColors = (status) => {
  switch (status) {
    case 'Terminé': return 'bg-green-100 text-green-700';
    case 'En cours': return 'bg-yellow-100 text-yellow-700';
    case 'En attente': return 'bg-gray-100 text-gray-600';
    case 'Annulé': return 'bg-red-100 text-red-600';
    default: return 'bg-blue-100 text-blue-700';
  }
};

export default AddProjet;