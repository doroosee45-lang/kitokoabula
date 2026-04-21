import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaPlus, FaTimes, FaHome, FaBuilding, FaCity,
  FaCheckCircle, FaTrash, FaEye, FaArrowLeft,
  FaUpload, FaCamera, FaImages
} from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import { usePlans } from '../../components/contexts/PlanContext';

/* ════════════════════════════════════════
   CONSTANTES
════════════════════════════════════════ */
const CATEGORIES = [
  { value: 'maison',      label: 'Maison',      icon: <FaHome />,     },
  { value: 'villa',       label: 'Villa',        icon: <FaBuilding />, },
  { value: 'appartement', label: 'Appartement',  icon: <FaCity />,     },
  { value: 'duplex',      label: 'Duplex',       icon: <FaBuilding />, },
];

const DOCS_SUGGESTIONS = [
  'Plan de masse', 'Plans de niveaux', 'Coupes', 'Élévations',
  'Détails techniques', 'Plan piscine', 'Plan électrique',
  'Plan plomberie', 'Détails des finitions',
];

const emptyForm = {
  title: '', description: '', category: 'maison',
  surface: '', chambres: '', sdb: '', etages: '', price: '',
  image: '',       // base64 dataURL
  gallery: [],     // tableau de base64 dataURL
  details: [],
  plansInclus: [],
};

/* ════════════════════════════════════════
   SOUS-COMPOSANTS
════════════════════════════════════════ */
const Tag = ({ label, onRemove, color = 'gray' }) => (
  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium
    bg-${color}-100 text-${color}-700 border border-${color}-200`}>
    {label}
    <button type="button" onClick={onRemove} className="hover:text-red-500 transition-colors ml-1">
      <FaTimes size={10} />
    </button>
  </span>
);

/* ════════════════════════════════════════
   COMPOSANT PRINCIPAL
════════════════════════════════════════ */
const AddPlan = () => {
  const { addPlan } = usePlans();
  const navigate    = useNavigate();

  const [form, setForm]           = useState(emptyForm);
  const [newDetail, setNewDetail] = useState('');
  const [newDoc, setNewDoc]       = useState('');
  const [step, setStep]           = useState(1);
  const [preview, setPreview]     = useState(false);
  const [errors, setErrors]       = useState({});

  // Refs pour les inputs file (cachés)
  const mainImgRef    = useRef(null);
  const galleryImgRef = useRef(null);

  /* ── Utilitaire : fichier → base64 ── */
  const toBase64 = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.readAsDataURL(file);
    });

  /* ── Handlers champs texte ── */
  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  };

  /* ── Handlers tags (details / plansInclus) ── */
  const pushItem = (key, val, setVal) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    setForm(f => ({ ...f, [key]: [...f[key], trimmed] }));
    setVal('');
  };
  const removeItem = (key, index) =>
    setForm(f => ({ ...f, [key]: f[key].filter((_, i) => i !== index) }));

  /* ── Handler image principale (1 seul fichier) ── */
  const handleMainImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image trop lourde (max 5 Mo)');
      return;
    }
    const b64 = await toBase64(file);
    set('image', b64);
    // reset input pour permettre re-sélection du même fichier
    e.target.value = '';
  };

  /* ── Handler galerie (plusieurs fichiers) ── */
  const handleGalleryImages = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const oversized = files.find(f => f.size > 5 * 1024 * 1024);
    if (oversized) { toast.error(`"${oversized.name}" dépasse 5 Mo`); return; }
    const b64s = await Promise.all(files.map(toBase64));
    setForm(f => ({ ...f, gallery: [...f.gallery, ...b64s] }));
    e.target.value = '';
  };

  /* ── Validation par étape ── */
  const validate = (s) => {
    const e = {};
    if (s === 1) {
      if (!form.title.trim())       e.title       = 'Le titre est obligatoire';
      if (!form.description.trim()) e.description = 'La description est obligatoire';
    }
    if (s === 2) {
      if (!form.surface.trim())      e.surface  = 'La surface est obligatoire';
      if (!form.chambres)            e.chambres = 'Nombre de chambres obligatoire';
      if (!form.sdb)                 e.sdb      = 'Nombre de SDB obligatoire';
      if (!form.price.trim())        e.price    = 'Le prix est obligatoire';
      if (form.details.length === 0) e.details  = 'Ajoutez au moins une caractéristique';
    }
    if (s === 3) {
      if (!form.image) e.image = "Veuillez choisir une image principale";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate(step)) setStep(s => s + 1); };
  const prev = () => setStep(s => s - 1);

  /* ── Soumission ── */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate(3)) return;
    addPlan({
      ...form,
      chambres: Number(form.chambres),
      sdb:      Number(form.sdb),
      etages:   Number(form.etages) || 0,
      // si galerie vide → mettre l'image principale dedans pour le modal
      gallery:  form.gallery.length > 0 ? form.gallery : [form.image],
      surface:  form.surface.includes('m²') ? form.surface : `${form.surface} m²`,
    });
    toast.success('✅ Plan ajouté avec succès !', {
      duration: 3000,
      style: { background: '#1e40af', color: '#fff', fontWeight: '600' },
    });
    setTimeout(() => navigate('/plan'), 1500);
  };

  /* ════════ SOUS-COMPOSANTS LOCAUX ════════ */

  // Carte aperçu (colonne droite)
  const PreviewCard = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-sm mx-auto">
      <div className="relative h-52 bg-gray-100">
        {form.image ? (
          <img src={form.image} alt="aperçu" className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-300">
            <FaImages size={40} />
            <p className="text-xs text-gray-400">Aucune image</p>
          </div>
        )}
        <div className="absolute top-3 right-3 flex gap-2">
          {form.surface && (
            <span className="px-2 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold">
              {form.surface}{!form.surface.includes('m²') ? ' m²' : ''}
            </span>
          )}
          {form.chambres && (
            <span className="px-2 py-1 bg-purple-600 text-white rounded-full text-xs font-semibold">
              {form.chambres} ch.
            </span>
          )}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold mb-1">{form.title || 'Titre du plan'}</h3>
        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{form.description || 'Description...'}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {form.details.slice(0, 3).map((d, i) => (
            <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-lg text-xs">{d}</span>
          ))}
        </div>
        <p className="text-blue-600 font-bold text-lg">{form.price || 'Prix non défini'}</p>
      </div>
    </motion.div>
  );

  // Barre de progression 3 étapes
  const StepBar = () => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {['Général', 'Détails', 'Photos'].map((label, idx) => {
        const s = idx + 1;
        return (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-1">
              <div className={`flex items-center justify-center w-9 h-9 rounded-full font-bold text-sm transition-all duration-300
                ${step === s ? 'bg-blue-600 text-white shadow-lg scale-110'
                  : step > s  ? 'bg-green-500 text-white'
                  : 'bg-gray-200 text-gray-500'}`}>
                {step > s ? <FaCheckCircle size={15} /> : s}
              </div>
              <span className={`text-xs font-medium ${step === s ? 'text-blue-600' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
            {s < 3 && (
              <div className={`flex-1 h-1 rounded mb-4 max-w-[50px] transition-all duration-300
                ${step > s ? 'bg-green-400' : 'bg-gray-200'}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );

  /* ════════════════════════════════════════
     RENDER
  ════════════════════════════════════════ */
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Toaster position="top-right" />

      <div className="container mx-auto px-4 py-8">

        {/* ── Header ── */}
        <div className="flex items-center justify-between mb-6">
          <button type="button" onClick={() => navigate('/plan')}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">
            <FaArrowLeft /> Retour aux plans
          </button>
          <button type="button" onClick={() => setPreview(p => !p)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-medium transition-all
              ${preview
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'}`}>
            <FaEye /> {preview ? 'Masquer aperçu' : 'Prévisualiser'}
          </button>
        </div>

        <div className={`grid gap-8 ${preview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-2xl mx-auto'}`}>

          {/* ════ CARTE FORMULAIRE ════ */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-center mb-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Ajouter un plan
              </h1>
            </div>

            <StepBar />

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">

                {/* ══════════════════════
                    ÉTAPE 1 — Général
                ══════════════════════ */}
                {step === 1 && (
                  <motion.div key="step1"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}
                    className="space-y-5">

                    {/* Titre */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Titre <span className="text-red-500">*</span>
                      </label>
                      <input
                        value={form.title}
                        onChange={e => set('title', e.target.value)}
                        placeholder="Ex : Villa Moderne 5 chambres"
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                          ${errors.title ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                      />
                      {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Description <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        value={form.description}
                        onChange={e => set('description', e.target.value)}
                        rows={3}
                        placeholder="Décrivez le plan en quelques phrases..."
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition
                          ${errors.description ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                      />
                      {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                    </div>

                    {/* Catégorie */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Catégorie <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {CATEGORIES.map(cat => (
                          <button key={cat.value} type="button"
                            onClick={() => set('category', cat.value)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 font-medium transition-all
                              ${form.category === cat.value
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-200 hover:border-blue-300 text-gray-600'}`}>
                            <span className="text-lg">{cat.icon}</span> {cat.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ══════════════════════
                    ÉTAPE 2 — Détails
                ══════════════════════ */}
                {step === 2 && (
                  <motion.div key="step2"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}
                    className="space-y-5">

                    {/* Surface + Prix */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Surface <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            value={form.surface}
                            onChange={e => set('surface', e.target.value)}
                            placeholder="120"
                            className={`w-full px-4 py-3 pr-12 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500
                              ${errors.surface ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">m²</span>
                        </div>
                        {errors.surface && <p className="text-red-500 text-xs mt-1">{errors.surface}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">
                          Prix <span className="text-red-500">*</span>
                        </label>
                        <input
                          value={form.price}
                          onChange={e => set('price', e.target.value)}
                          placeholder="250 000 €"
                          className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500
                            ${errors.price ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                        />
                        {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                      </div>
                    </div>

                    {/* Chambres / SDB / Étages */}
                    <div className="grid grid-cols-3 gap-4">
                      {[
                        { key: 'chambres', label: 'Chambres',      emoji: '🛏️' },
                        { key: 'sdb',      label: 'Salles de bain', emoji: '🚿' },
                        { key: 'etages',   label: 'Étages',         emoji: '🏠' },
                      ].map(({ key, label, emoji }) => (
                        <div key={key}>
                          <label className="block text-sm font-semibold text-gray-700 mb-1">
                            {emoji} {label} <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="number" min="0" max="20"
                            value={form[key]}
                            onChange={e => set(key, e.target.value)}
                            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-center font-bold
                              ${errors[key] ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                          />
                          {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
                        </div>
                      ))}
                    </div>

                    {/* Caractéristiques */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">
                        Caractéristiques <span className="text-red-500">*</span>
                        <span className="font-normal text-gray-400 ml-1 text-xs">(ex : Garage attenant)</span>
                      </label>
                      <div className="flex gap-2 mb-2">
                        <input
                          value={newDetail}
                          onChange={e => setNewDetail(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), pushItem('details', newDetail, setNewDetail))}
                          placeholder="Ajouter une caractéristique..."
                          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button type="button"
                          onClick={() => pushItem('details', newDetail, setNewDetail)}
                          className="px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                          <FaPlus />
                        </button>
                      </div>
                      {errors.details && <p className="text-red-500 text-xs mb-2">{errors.details}</p>}
                      <div className="flex flex-wrap gap-2 min-h-[44px] p-2 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        {form.details.length === 0
                          ? <p className="text-gray-400 text-xs m-auto">Aucune caractéristique ajoutée</p>
                          : form.details.map((d, i) => (
                              <Tag key={i} label={d} color="blue" onRemove={() => removeItem('details', i)} />
                            ))
                        }
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ══════════════════════
                    ÉTAPE 3 — Photos & Documents
                ══════════════════════ */}
                {step === 3 && (
                  <motion.div key="step3"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}
                    className="space-y-6">

                    {/* ── IMAGE PRINCIPALE ── */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Image principale <span className="text-red-500">*</span>
                      </label>

                      {/* Input file caché */}
                      <input
                        ref={mainImgRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={handleMainImage}
                        className="hidden"
                      />

                      {form.image ? (
                        /* ── Prévisualisation image choisie ── */
                        <div className="relative rounded-2xl overflow-hidden border-2 border-blue-300 shadow-md">
                          <img
                            src={form.image}
                            alt="principale"
                            className="w-full h-52 object-cover"
                          />
                          {/* Overlay hover */}
                          <div
                            onClick={() => mainImgRef.current.click()}
                            className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2
                              opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                            <FaCamera size={24} className="text-white" />
                            <p className="text-white text-sm font-semibold">Changer l'image</p>
                          </div>
                          {/* Bouton supprimer */}
                          <button
                            type="button"
                            onClick={() => set('image', '')}
                            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 shadow-lg transition">
                            <FaTimes size={12} />
                          </button>
                          {/* Badge nom */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                            <p className="text-white text-xs font-medium">✅ Image principale sélectionnée</p>
                          </div>
                        </div>
                      ) : (
                        /* ── Zone de sélection vide ── */
                        <div
                          onClick={() => mainImgRef.current.click()}
                          className={`cursor-pointer rounded-2xl border-2 border-dashed transition-all p-8
                            flex flex-col items-center justify-center gap-3 text-center
                            ${errors.image
                              ? 'border-red-400 bg-red-50'
                              : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'}`}>
                          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                            <FaUpload size={24} className="text-blue-500" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-700">Cliquez pour choisir une image</p>
                            <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP — Max 5 Mo</p>
                          </div>
                        </div>
                      )}
                      {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                    </div>

                    {/* ── GALERIE ── */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Galerie d'images
                        <span className="font-normal text-gray-400 ml-1 text-xs">(sélection multiple possible)</span>
                      </label>

                      {/* Input file caché multi */}
                      <input
                        ref={galleryImgRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        multiple
                        onChange={handleGalleryImages}
                        className="hidden"
                      />

                      {/* Bouton ajouter galerie */}
                      <div
                        onClick={() => galleryImgRef.current.click()}
                        className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300
                          hover:border-purple-400 bg-gray-50 hover:bg-purple-50 transition-all
                          flex items-center justify-center gap-3 p-4 mb-3">
                        <div className="w-9 h-9 rounded-full bg-purple-100 flex items-center justify-center">
                          <FaImages size={16} className="text-purple-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700">Ajouter des photos à la galerie</p>
                          <p className="text-xs text-gray-400">Vous pouvez sélectionner plusieurs fichiers à la fois</p>
                        </div>
                        <FaPlus className="text-purple-400 ml-auto" />
                      </div>

                      {/* Miniatures galerie */}
                      {form.gallery.length > 0 && (
                        <div className="grid grid-cols-3 gap-3">
                          {form.gallery.map((src, i) => (
                            <div key={i}
                              className="relative h-24 rounded-xl overflow-hidden bg-gray-100 border border-gray-200 group shadow-sm">
                              <img src={src} alt={`galerie ${i + 1}`} className="w-full h-full object-cover" />
                              {/* Overlay */}
                              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition" />
                              {/* Bouton supprimer */}
                              <button type="button"
                                onClick={() => removeItem('gallery', i)}
                                className="absolute top-1.5 right-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5
                                  opacity-0 group-hover:opacity-100 transition shadow">
                                <FaTrash size={10} />
                              </button>
                              {/* Numéro */}
                              <div className="absolute bottom-1 left-2 text-white text-xs font-bold
                                opacity-0 group-hover:opacity-100 transition">
                                #{i + 1}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {form.gallery.length > 0 && (
                        <p className="text-xs text-gray-400 mt-2 text-center">
                          {form.gallery.length} photo{form.gallery.length > 1 ? 's' : ''} dans la galerie
                        </p>
                      )}
                    </div>

                    {/* ── DOCUMENTS INCLUS ── */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Documents inclus
                      </label>
                      {/* Suggestions rapides */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {DOCS_SUGGESTIONS
                          .filter(d => !form.plansInclus.includes(d))
                          .map(doc => (
                            <button key={doc} type="button"
                              onClick={() => setForm(f => ({ ...f, plansInclus: [...f.plansInclus, doc] }))}
                              className="px-2.5 py-1 text-xs bg-gray-100 hover:bg-green-100 hover:text-green-700
                                text-gray-600 rounded-lg border border-transparent hover:border-green-300 transition">
                              + {doc}
                            </button>
                          ))
                        }
                      </div>
                      {/* Input custom */}
                      <div className="flex gap-2 mb-2">
                        <input
                          value={newDoc}
                          onChange={e => setNewDoc(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), pushItem('plansInclus', newDoc, setNewDoc))}
                          placeholder="Document personnalisé..."
                          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                        <button type="button"
                          onClick={() => pushItem('plansInclus', newDoc, setNewDoc)}
                          className="px-4 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition">
                          <FaPlus />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 min-h-[44px] p-2 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        {form.plansInclus.length === 0
                          ? <p className="text-gray-400 text-xs m-auto">Aucun document ajouté</p>
                          : form.plansInclus.map((d, i) => (
                              <Tag key={i} label={d} color="green" onRemove={() => removeItem('plansInclus', i)} />
                            ))
                        }
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Boutons navigation ── */}
              <div className={`flex gap-3 mt-8 ${step === 1 ? 'justify-end' : 'justify-between'}`}>
                {step > 1 && (
                  <button type="button" onClick={prev}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition-all">
                    ← Précédent
                  </button>
                )}
                {step < 3 ? (
                  <button type="button" onClick={next}
                    className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold
                      hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                    Suivant →
                  </button>
                ) : (
                  <button type="submit"
                    className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold
                      hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl
                      transform hover:-translate-y-0.5 flex items-center gap-2">
                    <FaCheckCircle /> Ajouter le plan
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* ════ APERÇU ════ */}
          {preview && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="lg:sticky lg:top-24 h-fit space-y-4">
              <h2 className="text-lg font-bold text-center text-gray-700">Aperçu de la carte</h2>
              <PreviewCard />
              <div className="bg-white rounded-2xl shadow p-5 text-sm text-gray-600 space-y-2">
                <p><span className="font-semibold">Catégorie :</span> {CATEGORIES.find(c => c.value === form.category)?.label}</p>
                <p><span className="font-semibold">Caractéristiques :</span> {form.details.length} ajoutée(s)</p>
                <p>
                  <span className="font-semibold">Image principale :</span>{' '}
                  {form.image ? <span className="text-green-600">✅ Choisie</span> : <span className="text-gray-400">Non choisie</span>}
                </p>
                <p><span className="font-semibold">Photos galerie :</span> {form.gallery.length} ajoutée(s)</p>
                <p><span className="font-semibold">Documents :</span> {form.plansInclus.length} inclus</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddPlan;
