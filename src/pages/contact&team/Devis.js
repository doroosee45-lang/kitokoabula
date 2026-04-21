import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import {
  FaBuilding, FaHardHat, FaRoad, FaPaw, FaFish, FaLaptopCode,
  FaCheckCircle, FaArrowRight, FaArrowLeft, FaUser, FaEnvelope,
  FaPhone, FaFileAlt, FaClock, FaShieldAlt, FaHeadset
} from 'react-icons/fa';
import * as images from '../../assets/images';

const PROJECT_TYPES = [
  { value: 'Architecture',      label: 'Architecture',      icon: FaBuilding,   desc: 'Conception et plans architecturaux',   color: '#2563EB', bg: '#EFF6FF' },
  { value: 'BTP / Génie Civil', label: 'BTP / Génie Civil', icon: FaHardHat,    desc: 'Construction, béton, structures',      color: '#D97706', bg: '#FFFBEB' },
  { value: 'Infrastructure',    label: 'Infrastructure',    icon: FaRoad,        desc: 'Routes, ponts, réseaux',               color: '#059669', bg: '#ECFDF5' },
  { value: 'Élevage',           label: 'Élevage',           icon: FaPaw,         desc: "Projets d'élevage et agropastoraux",  color: '#7C3AED', bg: '#F5F3FF' },
  { value: 'Pisciculture',      label: 'Pisciculture',      icon: FaFish,        desc: 'Aquaculture et bassins piscicoles',   color: '#0891B2', bg: '#ECFEFF' },
  { value: 'Digitalisation',    label: 'Digitalisation',    icon: FaLaptopCode,  desc: 'Solutions numériques et IT',          color: '#DC2626', bg: '#FEF2F2' },
];

const BUDGET_OPTIONS = ['< 10 000 €', '10 000 – 50 000 €', '50 000 – 200 000 €', '200 000 – 1 000 000 €', '+ 1 000 000 €', 'A définir'];
const DELAI_OPTIONS  = ['Moins de 3 mois', '3 a 6 mois', '6 a 12 mois', 'Plus de 12 mois', 'Flexible'];
const STEPS          = ['Type de projet', 'Détails', 'Contact'];

const Devis = () => {
  const [step, setStep]                 = useState(0);
  const [selectedType, setSelectedType] = useState('');
  const [submitted, setSubmitted]       = useState(false);

  const { register, handleSubmit, formState: { errors }, watch, reset, trigger } = useForm();

  const goNext = async () => {
    if (step === 0 && !selectedType) {
      toast.error('Veuillez sélectionner un type de projet');
      return;
    }
    if (step === 1) {
      const ok = await trigger(['budget', 'delai', 'description']);
      if (!ok) return;
    }
    setStep(s => s + 1);
  };

  const goPrev = () => setStep(s => s - 1);

  const onSubmit = async (data) => {
    try {
      await axios.post('http://localhost:5000/api/devis', { ...data, projectType: selectedType });
      setSubmitted(true);
      reset();
    } catch (err) {
      console.error(err);
      toast.error("Erreur lors de l'envoi. Veuillez réessayer.");
    }
  };

  const selectedProject = PROJECT_TYPES.find(p => p.value === selectedType);

  // ── Succès ────────────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen pt-20 bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl p-12 text-center max-w-lg w-full">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaCheckCircle className="text-green-500 text-5xl" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Demande envoyée !</h2>
          <p className="text-gray-500 mb-2">Merci pour votre demande de devis.</p>
          <p className="text-gray-500 mb-8">
            Nous vous contacterons dans les{' '}
            <strong>24 heures</strong>.
          </p>
          {selectedProject && (
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-8"
              style={{ backgroundColor: selectedProject.bg, color: selectedProject.color }}
            >
              {React.createElement(selectedProject.icon)}
              {selectedProject.label}
            </div>
          )}
          <div>
            <button
              onClick={() => { setSubmitted(false); setStep(0); setSelectedType(''); }}
              className="px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              Faire une nouvelle demande
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Page principale ───────────────────────────────────────────────────────
  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <Toaster position="top-right" />

      {/* Hero — deux images avec zoom CSS, pas de framer-motion sur le texte */}
      <style>{`
        @keyframes zoomLeft  { 0%,100% { transform: scale(1);    } 50% { transform: scale(1.12); } }
        @keyframes zoomRight { 0%,100% { transform: scale(1.08); } 50% { transform: scale(1);    } }
        .hero-zoom-left  { animation: zoomLeft  18s ease-in-out infinite; }
        .hero-zoom-right { animation: zoomRight 22s ease-in-out infinite; }
      `}</style>
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        {/* Image gauche */}
        <div className="absolute top-0 left-0 w-1/2 h-full overflow-hidden">
          <img src={images.real} alt="Devis gauche" className="w-full h-full object-cover hero-zoom-left" />
        </div>
        {/* Image droite */}
        <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
          <img src={images.real} alt="Devis droite" className="w-full h-full object-cover hero-zoom-right" />
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Contenu */}
        <div className="relative z-10 text-center text-white px-4">
          <span className="inline-block bg-blue-600 text-sm font-semibold px-4 py-1 rounded-full mb-4">
            Gratuit et sans engagement
          </span>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Demande de Devis</h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-200">
            Obtenez une estimation personnalisée en 3 étapes simples
          </p>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { Icon: FaClock,     title: 'Réponse sous 24h', desc: 'Notre équipe vous contacte rapidement' },
              { Icon: FaShieldAlt, title: 'Devis gratuit',    desc: 'Aucun frais, aucun engagement' },
              { Icon: FaHeadset,   title: 'Accompagnement',   desc: 'Un expert dédié a votre projet' },
            ].map(({ Icon, title, desc }, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                  <Icon className="text-blue-600 text-2xl" />
                </div>
                <h4 className="font-bold text-gray-800">{title}</h4>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">

          {/* Barre de progression */}
          <div className="flex items-center justify-between mb-10">
            {STEPS.map((label, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step > i  ? 'bg-blue-600 text-white' :
                    step === i ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' :
                                 'bg-white text-gray-400 border-2 border-gray-200'}`}>
                    {step > i ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs font-medium ${step >= i ? 'text-blue-600' : 'text-gray-400'}`}>
                    {label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="flex-1 h-1 mx-3 mb-5 rounded-full bg-gray-200 overflow-hidden">
                    <div className="h-full bg-blue-600 transition-all duration-500"
                      style={{ width: step > i ? '100%' : '0%' }} />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Card */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

            {/* ── Étape 0 : Type de projet ── */}
            {step === 0 && (
              <div className="p-8 md:p-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Quel est votre projet ?</h2>
                <p className="text-gray-500 mb-8">Sélectionnez le domaine qui correspond a votre besoin</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROJECT_TYPES.map(type => {
                    const Icon = type.icon;
                    const active = selectedType === type.value;
                    return (
                      <button key={type.value} type="button" onClick={() => setSelectedType(type.value)}
                        className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 ${active ? 'shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                        style={active ? { backgroundColor: type.bg, borderColor: type.color } : {}}>
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                          style={{ backgroundColor: type.bg, color: type.color }}>
                          <Icon />
                        </div>
                        <div>
                          <p className="font-bold text-gray-800">{type.label}</p>
                          <p className="text-sm text-gray-500">{type.desc}</p>
                        </div>
                        {active && <FaCheckCircle className="ml-auto text-blue-600 text-xl flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── Étape 1 : Détails ── */}
            {step === 1 && (
              <div className="p-8 md:p-10">
                {selectedProject && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-semibold mb-6"
                    style={{ backgroundColor: selectedProject.bg, color: selectedProject.color }}>
                    {React.createElement(selectedProject.icon)}
                    {selectedProject.label}
                  </div>
                )}
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Détails du projet</h2>
                <p className="text-gray-500 mb-8">Donnez-nous plus d'informations pour affiner votre devis</p>

                <div className="space-y-6">
                  {/* Budget */}
                  <div>
                    <p className="block text-sm font-semibold text-gray-700 mb-3">Budget estimé</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {BUDGET_OPTIONS.map(b => {
                        const checked = watch('budget') === b;
                        return (
                          <label key={b} className="cursor-pointer">
                            <input type="radio" value={b}
                              {...register('budget', { required: 'Veuillez choisir un budget' })}
                              className="sr-only" />
                            <div className={`px-3 py-2.5 rounded-xl border-2 text-sm text-center font-medium transition-all cursor-pointer
                              ${checked ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                              {b}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    {errors.budget && <p className="mt-2 text-sm text-red-600">{errors.budget.message}</p>}
                  </div>

                  {/* Délai */}
                  <div>
                    <p className="block text-sm font-semibold text-gray-700 mb-3">Délai souhaité</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {DELAI_OPTIONS.map(d => {
                        const checked = watch('delai') === d;
                        return (
                          <label key={d} className="cursor-pointer">
                            <input type="radio" value={d}
                              {...register('delai', { required: 'Veuillez choisir un délai' })}
                              className="sr-only" />
                            <div className={`px-3 py-2.5 rounded-xl border-2 text-sm text-center font-medium transition-all cursor-pointer
                              ${checked ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                              {d}
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    {errors.delai && <p className="mt-2 text-sm text-red-600">{errors.delai.message}</p>}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Description du projet
                    </label>
                    <textarea rows="5"
                      placeholder="Décrivez votre projet, vos besoins, la localisation, les contraintes..."
                      {...register('description', {
                        required: 'Veuillez décrire votre projet',
                        minLength: { value: 20, message: 'Minimum 20 caractères' }
                      })}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 resize-none transition-colors ${errors.description ? 'border-red-400' : 'border-gray-200'}`}
                    />
                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* ── Étape 2 : Contact ── */}
            {step === 2 && (
              <div className="p-8 md:p-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Vos coordonnées</h2>
                <p className="text-gray-500 mb-8">Pour que nous puissions vous envoyer votre devis</p>
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Nom complet
                      </label>
                      <input type="text" placeholder="Jean Dupont"
                        {...register('name', { required: 'Le nom est requis' })}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-colors ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Email
                      </label>
                      <input type="email" placeholder="jean@exemple.com"
                        {...register('email', {
                          required: "L'email est requis",
                          pattern: { value: /^\S+@\S+\.\S+$/, message: 'Email invalide' }
                        })}
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                    <input type="tel" placeholder="+216 XX XXX XXX" {...register('phone')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Société / Organisation
                    </label>
                    <input type="text" placeholder="Nom de votre entreprise (optionnel)" {...register('company')}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                  </div>

                  {/* Récapitulatif */}
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
                    <p className="font-bold text-gray-700 mb-3">Récapitulatif</p>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span className="font-medium">Projet :</span>
                        <span className="text-blue-600 font-semibold">{selectedType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Budget :</span>
                        <span>{watch('budget') || '—'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-medium">Délai :</span>
                        <span>{watch('delai') || '—'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Boutons navigation — stables, jamais animés */}
            <div className="px-8 pb-8 md:px-10 flex justify-between items-center border-t border-gray-100 pt-6">
              {step > 0 ? (
                <button type="button" onClick={goPrev}
                  className="flex items-center gap-2 px-6 py-3 border-2 border-gray-200 rounded-xl text-gray-600 font-semibold hover:bg-gray-50 transition-colors">
                  <FaArrowLeft />
                  Retour
                </button>
              ) : <div />}

              {step < 2 ? (
                <button type="button" onClick={goNext}
                  className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                  Suivant
                  <FaArrowRight />
                </button>
              ) : (
                <button type="button" onClick={handleSubmit(onSubmit)}
                  className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg shadow-green-200">
                  <FaCheckCircle />
                  Envoyer ma demande
                </button>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Devis;