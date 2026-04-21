import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaArrowLeft, FaEye, FaPlus, FaTimes, FaCheckCircle,
  FaUpload, FaCamera, FaUser, FaEnvelope, FaPhone,
  FaMapMarkerAlt, FaBriefcase, FaGraduationCap,
  FaLinkedin, FaTwitter, FaInstagram, FaGithub,
} from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import { useTeam } from '../../components/contexts/Teamcontext';

/* ════════════════════════════════════════
   CONSTANTES
════════════════════════════════════════ */
const emptyForm = {
  name:       '',
  position:   '',
  shortDesc:  '',
  bio:        '',
  fullDesc:   '',
  skills:     [],
  email:      '',
  phone:      '',
  location:   '',
  experience: '',
  education:  '',
  image:      '',   // base64 dataURL
  social: {
    linkedin:  '',
    twitter:   '',
    instagram: '',
    github:    '',
  },
};

const STEP_LABELS = ['Identité', 'Informations', 'Photo & Réseaux'];

/* ════════════════════════════════════════
   SOUS-COMPOSANTS
════════════════════════════════════════ */
const Tag = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium
    bg-blue-100 text-blue-700 border border-blue-200">
    {label}
    <button type="button" onClick={onRemove} className="hover:text-red-500 transition-colors ml-1">
      <FaTimes size={10} />
    </button>
  </span>
);

const Field = ({ label, required, error, children }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
  </div>
);

/* ════════════════════════════════════════
   COMPOSANT PRINCIPAL
════════════════════════════════════════ */
const AddTeam = () => {
  const { addMember } = useTeam();
  const navigate      = useNavigate();
  const photoRef      = useRef(null);

  const [form, setForm]         = useState(emptyForm);
  const [newSkill, setNewSkill] = useState('');
  const [step, setStep]         = useState(1);
  const [preview, setPreview]   = useState(false);
  const [errors, setErrors]     = useState({});

  /* ── Setters ── */
  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  };

  const setSocial = (key, val) =>
    setForm(f => ({ ...f, social: { ...f.social, [key]: val } }));

  /* ── Skills ── */
  const addSkill = () => {
    const t = newSkill.trim();
    if (!t || form.skills.includes(t)) return;
    setForm(f => ({ ...f, skills: [...f.skills, t] }));
    setNewSkill('');
  };
  const removeSkill = (i) =>
    setForm(f => ({ ...f, skills: f.skills.filter((_, idx) => idx !== i) }));

  /* ── Upload photo ── */
  const toBase64 = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.readAsDataURL(file);
    });

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image trop lourde (max 5 Mo)'); return; }
    const b64 = await toBase64(file);
    set('image', b64);
    e.target.value = '';
  };

  /* ── Validation ── */
  const validate = (s) => {
    const e = {};
    if (s === 1) {
      if (!form.name.trim())      e.name      = 'Le nom est obligatoire';
      if (!form.position.trim())  e.position  = 'Le poste est obligatoire';
      if (!form.shortDesc.trim()) e.shortDesc = 'La courte description est obligatoire';
      if (!form.bio.trim())       e.bio       = 'La biographie est obligatoire';
    }
    if (s === 2) {
      if (!form.email.trim())      e.email      = "L'email est obligatoire";
      if (!form.phone.trim())      e.phone      = 'Le téléphone est obligatoire';
      if (!form.location.trim())   e.location   = 'La localisation est obligatoire';
      if (!form.experience.trim()) e.experience = "L'expérience est obligatoire";
      if (!form.education.trim())  e.education  = 'La formation est obligatoire';
      if (form.skills.length === 0) e.skills    = 'Ajoutez au moins une compétence';
    }
    if (s === 3) {
      if (!form.image) e.image = 'La photo est obligatoire';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validate(step)) setStep(s => s + 1); };
  const prev = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate(3)) return;
    addMember(form);
    toast.success('✅ Membre ajouté avec succès !', {
      duration: 3000,
      style: { background: '#1e40af', color: '#fff', fontWeight: '600' },
    });
    setTimeout(() => navigate('/team'), 1500);
  };

  /* ════════ APERÇU CARTE ════════ */
  const PreviewCard = () => (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-xs mx-auto">
      <div className="relative h-64 bg-gray-100 overflow-hidden">
        {form.image ? (
          <img src={form.image} alt="aperçu" className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-300 gap-2">
            <FaUser size={48} />
            <p className="text-xs text-gray-400">Aucune photo</p>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-1">{form.name || 'Nom du membre'}</h3>
        <p className="text-blue-600 font-medium text-sm mb-2">{form.position || 'Poste'}</p>
        <p className="text-gray-500 text-xs line-clamp-2">{form.shortDesc || 'Description courte...'}</p>
        {form.skills.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {form.skills.slice(0, 3).map((s, i) => (
              <span key={i} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">{s}</span>
            ))}
            {form.skills.length > 3 && (
              <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-xs">+{form.skills.length - 3}</span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );

  /* ════════ STEP BAR ════════ */
  const StepBar = () => (
    <div className="flex items-center justify-center gap-2 mb-8">
      {STEP_LABELS.map((label, idx) => {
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
              <span className={`text-xs font-medium whitespace-nowrap
                ${step === s ? 'text-blue-600' : 'text-gray-400'}`}>
                {label}
              </span>
            </div>
            {s < 3 && (
              <div className={`flex-1 h-1 rounded mb-4 max-w-[60px] transition-all duration-300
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
          <button type="button" onClick={() => navigate('/team')}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium">
            <FaArrowLeft /> Retour à l'équipe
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

          {/* ════ FORMULAIRE ════ */}
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-center mb-2">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Ajouter un membre
              </h1>
            </div>

            <StepBar />

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">

                {/* ══════════════════════
                    ÉTAPE 1 — Identité
                ══════════════════════ */}
                {step === 1 && (
                  <motion.div key="step1"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}
                    className="space-y-5">

                    {/* Nom */}
                    <Field label="Nom complet" required error={errors.name}>
                      <input
                        value={form.name}
                        onChange={e => set('name', e.target.value)}
                        placeholder="Ex : Sophie Martin"
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                          ${errors.name ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                      />
                    </Field>

                    {/* Poste */}
                    <Field label="Poste / Titre" required error={errors.position}>
                      <input
                        value={form.position}
                        onChange={e => set('position', e.target.value)}
                        placeholder="Ex : Architecte BIM Manager"
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                          ${errors.position ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                      />
                    </Field>

                    {/* Description courte */}
                    <Field label="Description courte" required error={errors.shortDesc}>
                      <input
                        value={form.shortDesc}
                        onChange={e => set('shortDesc', e.target.value)}
                        placeholder="Ex : Expert en modélisation 3D et coordination BIM."
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                          ${errors.shortDesc ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                      />
                    </Field>

                    {/* Biographie */}
                    <Field label="Biographie (courte)" required error={errors.bio}>
                      <textarea
                        value={form.bio}
                        onChange={e => set('bio', e.target.value)}
                        rows={3}
                        placeholder="Résumé du parcours et des points forts..."
                        className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition
                          ${errors.bio ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                      />
                    </Field>

                    {/* Description complète */}
                    <Field label="Description complète">
                      <textarea
                        value={form.fullDesc}
                        onChange={e => set('fullDesc', e.target.value)}
                        rows={4}
                        placeholder="Détails du parcours, projets, réalisations..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition"
                      />
                    </Field>
                  </motion.div>
                )}

                {/* ══════════════════════
                    ÉTAPE 2 — Informations
                ══════════════════════ */}
                {step === 2 && (
                  <motion.div key="step2"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}
                    className="space-y-5">

                    {/* Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Email" required error={errors.email}>
                        <div className="relative">
                          <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            type="email"
                            value={form.email}
                            onChange={e => set('email', e.target.value)}
                            placeholder="nom@entreprise.fr"
                            className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                              ${errors.email ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                          />
                        </div>
                      </Field>
                      <Field label="Téléphone" required error={errors.phone}>
                        <div className="relative">
                          <FaPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            value={form.phone}
                            onChange={e => set('phone', e.target.value)}
                            placeholder="+33 6 12 34 56 78"
                            className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                              ${errors.phone ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                          />
                        </div>
                      </Field>
                    </div>

                    {/* Localisation + Expérience */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label="Localisation" required error={errors.location}>
                        <div className="relative">
                          <FaMapMarkerAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            value={form.location}
                            onChange={e => set('location', e.target.value)}
                            placeholder="Paris, France"
                            className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                              ${errors.location ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                          />
                        </div>
                      </Field>
                      <Field label="Expérience" required error={errors.experience}>
                        <div className="relative">
                          <FaBriefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                          <input
                            value={form.experience}
                            onChange={e => set('experience', e.target.value)}
                            placeholder="Ex : 10 ans"
                            className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                              ${errors.experience ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                          />
                        </div>
                      </Field>
                    </div>

                    {/* Formation */}
                    <Field label="Formation / Diplôme" required error={errors.education}>
                      <div className="relative">
                        <FaGraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          value={form.education}
                          onChange={e => set('education', e.target.value)}
                          placeholder="Ex : ENSAPM, Master en Architecture"
                          className={`w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                            ${errors.education ? 'border-red-400 bg-red-50' : 'border-gray-300'}`}
                        />
                      </div>
                    </Field>

                    {/* Compétences */}
                    <Field label="Compétences" required error={errors.skills}>
                      <div className="flex gap-2 mb-2">
                        <input
                          value={newSkill}
                          onChange={e => setNewSkill(e.target.value)}
                          onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                          placeholder="Ex : Revit, Dynamo, AutoCAD..."
                          className="flex-1 px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button type="button" onClick={addSkill}
                          className="px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                          <FaPlus />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 min-h-[44px] p-2 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        {form.skills.length === 0
                          ? <p className="text-gray-400 text-xs m-auto">Aucune compétence ajoutée</p>
                          : form.skills.map((s, i) => (
                              <Tag key={i} label={s} onRemove={() => removeSkill(i)} />
                            ))
                        }
                      </div>
                    </Field>
                  </motion.div>
                )}

                {/* ══════════════════════
                    ÉTAPE 3 — Photo & Réseaux
                ══════════════════════ */}
                {step === 3 && (
                  <motion.div key="step3"
                    initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.22 }}
                    className="space-y-6">

                    {/* ── PHOTO ── */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Photo de profil <span className="text-red-500">*</span>
                      </label>

                      {/* Input caché */}
                      <input
                        ref={photoRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePhoto}
                        className="hidden"
                      />

                      {form.image ? (
                        <div className="relative rounded-2xl overflow-hidden border-2 border-blue-300 shadow-md">
                          <img
                            src={form.image}
                            alt="profil"
                            className="w-full h-56 object-cover object-top"
                          />
                          {/* Overlay changer */}
                          <div
                            onClick={() => photoRef.current.click()}
                            className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-2
                              opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                            <FaCamera size={24} className="text-white" />
                            <p className="text-white text-sm font-semibold">Changer la photo</p>
                          </div>
                          {/* Supprimer */}
                          <button type="button" onClick={() => set('image', '')}
                            className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1.5 shadow-lg transition">
                            <FaTimes size={12} />
                          </button>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                            <p className="text-white text-xs font-medium">✅ Photo sélectionnée</p>
                          </div>
                        </div>
                      ) : (
                        <div
                          onClick={() => photoRef.current.click()}
                          className={`cursor-pointer rounded-2xl border-2 border-dashed transition-all p-10
                            flex flex-col items-center justify-center gap-3 text-center
                            ${errors.image
                              ? 'border-red-400 bg-red-50'
                              : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'}`}>
                          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
                            <FaUpload size={24} className="text-blue-500" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-700">Cliquez pour choisir une photo</p>
                            <p className="text-xs text-gray-400 mt-1">JPG, PNG, WEBP — Max 5 Mo</p>
                          </div>
                        </div>
                      )}
                      {errors.image && <p className="text-red-500 text-xs mt-1">{errors.image}</p>}
                    </div>

                    {/* ── RÉSEAUX SOCIAUX ── */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-3">
                        Réseaux sociaux
                        <span className="font-normal text-gray-400 ml-1 text-xs">(optionnel)</span>
                      </label>
                      <div className="space-y-3">
                        {[
                          { key: 'linkedin',  icon: <FaLinkedin className="text-blue-600" />,  placeholder: 'https://linkedin.com/in/...' },
                          { key: 'twitter',   icon: <FaTwitter  className="text-sky-500" />,   placeholder: 'https://twitter.com/...'    },
                          { key: 'instagram', icon: <FaInstagram className="text-pink-500" />, placeholder: 'https://instagram.com/...'  },
                          { key: 'github',    icon: <FaGithub   className="text-gray-700" />,  placeholder: 'https://github.com/...'     },
                        ].map(({ key, icon, placeholder }) => (
                          <div key={key} className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg">{icon}</span>
                            <input
                              type="url"
                              value={form.social[key]}
                              onChange={e => setSocial(key, e.target.value)}
                              placeholder={placeholder}
                              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl
                                focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* ── Navigation ── */}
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
                    <FaCheckCircle /> Ajouter le membre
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
                <p>
                  <span className="font-semibold">Photo :</span>{' '}
                  {form.image
                    ? <span className="text-green-600">✅ Choisie</span>
                    : <span className="text-gray-400">Non choisie</span>}
                </p>
                <p><span className="font-semibold">Compétences :</span> {form.skills.length} ajoutée(s)</p>
                <p>
                  <span className="font-semibold">Réseaux :</span>{' '}
                  {Object.values(form.social).filter(Boolean).length} renseigné(s)
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddTeam;