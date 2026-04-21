import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaPlus, FaImage, FaCheckCircle, FaExclamationCircle,
  FaArrowLeft, FaTimes, FaLinkedin, FaTwitter, FaEnvelope,
  FaUser,
} from 'react-icons/fa';
import { useBureau } from '../../components/contexts/BureauContext';

// ─── Helpers ───────────────────────────────────────────────
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const DEPARTMENTS = [
  'Direction',
  'Architecture',
  'BTP',
  'Infrastructures',
  'Agro',
  'Digital & IT',
  'Administratif',
  'Commercial',
  'RH',
  'Autre',
];

const defaultForm = {
  name: '',
  role: '',
  department: '',
  bio: '',
  image: null,
  social: {
    linkedin: '',
    twitter: '',
    email: '',
  },
};

// ─── Component ─────────────────────────────────────────────
const AddMembre = () => {
  const navigate = useNavigate();
  const { addMembre } = useBureau();

  const [form, setForm]           = useState(defaultForm);
  const [errors, setErrors]       = useState({});
  const [toast, setToast]         = useState(null);
  const [isSubmitting, setSubmit] = useState(false);
  const [preview, setPreview]     = useState(null);
  const [dragActive, setDrag]     = useState(false);

  const photoRef = useRef();

  // ── Setters ──────────────────────────────────────────────
  const setField = (field, value) => {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  };

  const setSocial = (key, value) => {
    setForm(f => ({ ...f, social: { ...f.social, [key]: value } }));
    setErrors(e => ({ ...e, [`social_${key}`]: undefined }));
  };

  // ── Photo ─────────────────────────────────────────────────
  const handlePhoto = async (file) => {
    if (!file) return;
    const b64 = await fileToBase64(file);
    setField('image', b64);
    setPreview(b64);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handlePhoto(file);
  };

  // ── Validation ───────────────────────────────────────────
  const validate = () => {
    const e = {};
    if (!form.name.trim())       e.name       = 'Le nom est requis';
    if (!form.role.trim())       e.role       = 'Le rôle est requis';
    if (!form.department)        e.department = 'Le département est requis';
    if (!form.bio.trim())        e.bio        = 'La biographie est requise';
    if (!form.image)             e.image      = 'La photo est requise';
    if (!form.social.email.trim()) e.social_email = "L'email est requis";
    return e;
  };

  // ── Submit ───────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      showToast('error', 'Veuillez corriger les erreurs.');
      return;
    }
    setSubmit(true);
    try {
      addMembre(form);
      showToast('success', 'Membre ajouté avec succès !');
      setTimeout(() => navigate('/bureau'), 2000);
    } catch {
      showToast('error', "Une erreur s'est produite.");
    } finally {
      setSubmit(false);
    }
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), type === 'success' ? 2500 : 4000);
  };

  const handleReset = () => {
    setForm(defaultForm);
    setErrors({});
    setPreview(null);
  };

  // ─── Render ────────────────────────────────────────────────
  return (
    <div className="min-h-screen pt-20 pb-16"
      style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #fafafa 50%, #f5f3ff 100%)' }}>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -60 }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl text-white font-semibold text-sm ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
            {toast.type === 'success' ? <FaCheckCircle size={18} /> : <FaExclamationCircle size={18} />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 max-w-3xl">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-10">
          <button onClick={() => navigate('/bureau')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-6 transition-colors">
            <FaArrowLeft /> Retour au bureau
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
              <FaUser className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Ajouter un membre</h1>
              <p className="text-gray-500 mt-1">Remplissez le formulaire pour ajouter un nouveau membre à l'équipe</p>
            </div>
          </div>
        </motion.div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-8">

            {/* ── Section 1 : Photo ── */}
            <FormSection title="Photo du membre" icon="📷" delay={0.05}>
              <div
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={handleDrop}
                onClick={() => photoRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ${
                  dragActive ? 'border-blue-500 bg-blue-50 scale-[1.01]'
                  : errors.image ? 'border-red-400 bg-red-50'
                  : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
                }`}
              >
                {preview ? (
                  <div className="relative flex items-center justify-center py-6 px-6 gap-6">
                    <img src={preview} alt="Aperçu"
                      className="w-40 h-40 object-cover rounded-2xl shadow-lg ring-4 ring-blue-100" />
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
                        <FaCheckCircle /> Photo sélectionnée
                      </div>
                      <p className="text-gray-500 text-sm">Cliquez pour changer la photo</p>
                      <button type="button"
                        onClick={(e) => { e.stopPropagation(); setPreview(null); setField('image', null); }}
                        className="flex items-center gap-2 text-red-500 hover:text-red-700 text-sm font-medium transition-colors w-fit">
                        <FaTimes size={12} /> Supprimer
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
                    <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                      <FaImage className="text-blue-500" size={30} />
                    </div>
                    <p className="text-gray-700 font-semibold mb-1">Glissez la photo ici</p>
                    <p className="text-gray-400 text-sm">ou cliquez pour parcourir</p>
                    <p className="text-gray-400 text-xs mt-2">PNG, JPG, WEBP · Recommandé : format carré</p>
                  </div>
                )}
              </div>
              <input ref={photoRef} type="file" accept="image/*" className="hidden"
                onChange={e => handlePhoto(e.target.files[0])} />
              <FieldError msg={errors.image} />
            </FormSection>

            {/* ── Section 2 : Identité ── */}
            <FormSection title="Identité professionnelle" icon="👤" delay={0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Nom complet */}
                <div className="md:col-span-2">
                  <Label text="Nom complet" required />
                  <input type="text" value={form.name} onChange={e => setField('name', e.target.value)}
                    placeholder="Ex : Marie Dupont" className={iCls(errors.name)} />
                  <FieldError msg={errors.name} />
                </div>

                {/* Rôle */}
                <div>
                  <Label text="Rôle / Poste" required />
                  <input type="text" value={form.role} onChange={e => setField('role', e.target.value)}
                    placeholder="Ex : Ingénieur Génie Civil" className={iCls(errors.role)} />
                  <FieldError msg={errors.role} />
                </div>

                {/* Département */}
                <div>
                  <Label text="Département" required />
                  <select value={form.department} onChange={e => setField('department', e.target.value)}
                    className={iCls(errors.department)}>
                    <option value="">-- Sélectionner --</option>
                    {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                  <FieldError msg={errors.department} />
                </div>

                {/* Biographie */}
                <div className="md:col-span-2">
                  <Label text="Biographie courte" required />
                  <textarea value={form.bio} onChange={e => setField('bio', e.target.value)}
                    rows={3} placeholder="Ex : Spécialiste en calcul de structures avec 10 ans d'expérience…"
                    className={iCls(errors.bio) + ' resize-none'} />
                  <div className="flex justify-between">
                    <FieldError msg={errors.bio} />
                    <span className="text-xs text-gray-400 mt-1">{form.bio.length} / 200 caractères</span>
                  </div>
                </div>
              </div>
            </FormSection>

            {/* ── Section 3 : Réseaux sociaux ── */}
            <FormSection title="Coordonnées & Réseaux sociaux" icon="🔗" delay={0.2}>
              <div className="space-y-5">

                {/* Email */}
                <div>
                  <Label text="Email professionnel" required />
                  <div className="relative">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input type="email" value={form.social.email} onChange={e => setSocial('email', e.target.value)}
                      placeholder="prenom.nom@innov-consult.fr"
                      className={iCls(errors.social_email) + ' pl-11'} />
                  </div>
                  <FieldError msg={errors.social_email} />
                </div>

                {/* LinkedIn */}
                <div>
                  <Label text="LinkedIn" />
                  <div className="relative">
                    <FaLinkedin className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" size={16} />
                    <input type="url" value={form.social.linkedin} onChange={e => setSocial('linkedin', e.target.value)}
                      placeholder="https://linkedin.com/in/prenom-nom"
                      className={iCls() + ' pl-11'} />
                  </div>
                </div>

                {/* Twitter */}
                <div>
                  <Label text="Twitter / X" />
                  <div className="relative">
                    <FaTwitter className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-500" size={16} />
                    <input type="url" value={form.social.twitter} onChange={e => setSocial('twitter', e.target.value)}
                      placeholder="https://twitter.com/identifiant"
                      className={iCls() + ' pl-11'} />
                  </div>
                </div>
              </div>
            </FormSection>

            {/* ── Aperçu carte ── */}
            {(form.name || form.role || preview) && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
                  <span className="text-2xl">👁️</span> Aperçu de la carte
                </h2>
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden max-w-xs mx-auto">
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    {preview ? (
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <FaUser className="text-gray-300" size={60} />
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-900">{form.name || 'Nom du membre'}</h3>
                    <p className="text-blue-600 font-semibold text-sm mb-1">{form.role || 'Rôle'}</p>
                    <p className="text-gray-400 text-xs mb-2">{form.department || 'Département'}</p>
                    <p className="text-gray-600 text-sm line-clamp-2">{form.bio || 'Biographie...'}</p>
                    {form.social.email && (
                      <div className="flex items-center gap-1 mt-3 text-xs text-gray-400">
                        <FaEnvelope size={10} />
                        <span className="truncate">{form.social.email}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* ── Boutons ── */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <button type="button" onClick={handleReset}
                className="w-full sm:w-auto px-8 py-3 rounded-xl border-2 border-gray-300 text-gray-600 font-semibold hover:border-red-400 hover:text-red-500 hover:bg-red-50 transition-all duration-300">
                Réinitialiser
              </button>
              <motion.button type="submit" disabled={isSubmitting}
                whileTap={{ scale: 0.97 }} whileHover={{ scale: 1.02 }}
                className={`w-full sm:w-auto px-10 py-3 rounded-xl font-bold text-white shadow-xl transition-all duration-300 flex items-center justify-center gap-3 ${
                  isSubmitting
                    ? 'bg-blue-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700'
                }`}>
                {isSubmitting ? (
                  <><svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>Ajout en cours...</>
                ) : (
                  <><FaPlus /> Ajouter le membre</>
                )}
              </motion.button>
            </motion.div>

          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Sub-components ────────────────────────────────────────
const FormSection = ({ title, icon, children, delay = 0 }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }}
    className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 pb-4 border-b border-gray-100">
      <span className="text-2xl">{icon}</span>{title}
    </h2>
    {children}
  </motion.div>
);

const Label = ({ text, required }) => (
  <label className="block text-sm font-semibold text-gray-700 mb-2">
    {text} {required && <span className="text-red-500">*</span>}
  </label>
);

const FieldError = ({ msg }) => msg ? (
  <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
    <FaExclamationCircle size={12} /> {msg}
  </p>
) : null;

const iCls = (error) =>
  `w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 text-gray-800 bg-gray-50 focus:bg-white focus:outline-none focus:ring-0 ${
    error ? 'border-red-400 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'
  }`;

export default AddMembre;
