import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaTimes, FaEye, FaCheckCircle, FaPlus } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import { usePlans } from '../../components/contexts/PlanContext';

const PagePlans = () => {
  const { plans }  = usePlans();
  const navigate   = useNavigate();

  const [selectedPlan, setSelectedPlan]       = useState(null);
  const [showOrderForm, setShowOrderForm]     = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedImage, setSelectedImage]     = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', comment: '' });

  const handleOrderClick  = (plan) => { setSelectedPlan(plan); setShowOrderForm(true); };
  const handleDetailClick = (plan) => { setSelectedPlan(plan); setSelectedImage(plan.gallery[0]); setShowDetailModal(true); };

  const handleCloseModals = () => {
    setShowOrderForm(false);
    setShowDetailModal(false);
    setSelectedPlan(null);
    setSelectedImage(null);
    setFormData({ name: '', email: '', phone: '', comment: '' });
  };

  const handleInputChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    toast.success('Commande envoyée avec succès ! Nous vous contacterons rapidement.');
    handleCloseModals();
  };

  return (
    <div className="min-h-screen pt-20 bg-gradient-to-b from-gray-50 to-white">
      <Toaster position="top-right" />

      {/* ── Hero ── */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}>
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600"
            alt="Hero"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-bold mb-4">
            Nos Plans Architecturaux
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto mb-8">
            Des plans détaillés, prêts à l'emploi ou personnalisables selon vos besoins.
          </motion.p>
        </div>
      </section>

      {/* ── Intro ── */}
      <section className="py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto">
            Choisissez parmi notre sélection de plans réalisés par des architectes expérimentés.
            Chaque plan est fourni avec tous les détails techniques et peut être adapté à votre terrain.
          </motion.p>
        </div>
      </section>

      {/* ── Barre au-dessus de la grille ── */}
      <div className="container mx-auto px-4 mb-6 flex justify-between items-center">
        <p className="text-gray-500 text-sm">
          {plans.length} plan{plans.length > 1 ? 's' : ''} disponible{plans.length > 1 ? 's' : ''}
        </p>
        <button
          onClick={() => navigate('/plan/add')}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600
            text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700
            transition-all shadow hover:shadow-lg transform hover:-translate-y-0.5">
          <FaPlus size={14} /> Ajouter un plan
        </button>
      </div>

      {/* ── Grille des plans ── */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={plan.image} alt={plan.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <span className="px-3 py-1 bg-blue-600 text-white rounded-full text-xs font-semibold shadow-lg">
                      {plan.surface}
                    </span>
                    <span className="px-3 py-1 bg-purple-600 text-white rounded-full text-xs font-semibold shadow-lg">
                      {plan.chambres} ch.
                    </span>
                  </div>
                  {/* Badge Nouveau pour les plans ajoutés dynamiquement */}
                  {plan.id > 3 && (
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-green-500 text-white rounded-full text-xs font-bold shadow-lg animate-pulse">
                        Nouveau
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {plan.details.slice(0, 3).map((detail, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs">{detail}</span>
                    ))}
                    {plan.details.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs">
                        +{plan.details.length - 3}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-blue-600 font-bold text-lg">{plan.price}</p>
                    <span className="text-xs text-gray-400 capitalize bg-gray-100 px-2 py-1 rounded-full">
                      {plan.category}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => handleOrderClick(plan)}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg
                        font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                      Commander
                    </button>
                    <button
                      onClick={() => handleDetailClick(plan)}
                      className="p-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                      title="Voir les détails">
                      <FaEye className="text-gray-600" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section confiance ── */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: '📐', color: 'blue',   title: 'Plans détaillés',        desc: 'Cotes, matériaux, coupes, élévations – tout est inclus.'  },
              { icon: '⚡', color: 'purple', title: 'Modifications possibles', desc: 'Nous adaptons chaque plan à vos besoins spécifiques.'     },
              { icon: '📞', color: 'green',  title: 'Support dédié',           desc: 'Un architecte vous accompagne dans votre projet.'         },
            ].map(({ icon, color, title, desc }) => (
              <div key={title} className="p-6">
                <div className={`text-5xl mb-4 text-${color}-600`}>{icon}</div>
                <h3 className="text-xl font-bold mb-2">{title}</h3>
                <p className="text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Modal Détails ══ */}
      <AnimatePresence>
        {showDetailModal && selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            onClick={handleCloseModals}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}>
              <div className="relative p-8">
                <button onClick={handleCloseModals}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors z-10">
                  <FaTimes size={24} />
                </button>
                <div className="relative h-80 md:h-96 rounded-xl overflow-hidden mb-4">
                  <img src={selectedImage || selectedPlan.image} alt={selectedPlan.title}
                    className="w-full h-full object-contain bg-gray-100" />
                </div>
                {selectedPlan.gallery?.length > 0 && (
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {selectedPlan.gallery.map((imgSrc, index) => (
                      <button key={index} onClick={() => setSelectedImage(imgSrc)}
                        className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all
                          ${selectedImage === imgSrc
                            ? 'border-blue-600 shadow-lg scale-105'
                            : 'border-transparent hover:border-gray-300'}`}>
                        <img src={imgSrc} alt={`vue ${index + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">{selectedPlan.title}</h2>
                    <p className="text-gray-600 mb-4">{selectedPlan.description}</p>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      {[
                        { label: 'Surface',       val: selectedPlan.surface,  bg: 'blue'   },
                        { label: 'Chambres',       val: selectedPlan.chambres, bg: 'purple' },
                        { label: 'Salles de bain', val: selectedPlan.sdb,     bg: 'green'  },
                        { label: 'Étages',         val: selectedPlan.etages,  bg: 'orange' },
                      ].map(({ label, val, bg }) => (
                        <div key={label} className={`bg-${bg}-50 p-3 rounded-lg`}>
                          <p className="text-sm text-gray-600">{label}</p>
                          <p className="font-bold">{val}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-2xl font-bold text-blue-600">{selectedPlan.price}</p>
                  </div>
                </div>
                <div className="mt-8">
                  <h3 className="text-xl font-bold mb-4">Caractéristiques détaillées</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {selectedPlan.details.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {selectedPlan.plansInclus?.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-xl font-bold mb-4">Documents inclus</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedPlan.plansInclus.map((doc, i) => (
                        <span key={i} className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm">{doc}</span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={() => { setShowDetailModal(false); handleOrderClick(selectedPlan); }}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl
                      font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg">
                    Commander ce plan
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ Modal Commande ══ */}
      <AnimatePresence>
        {showOrderForm && selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
            onClick={handleCloseModals}>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }} transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}>
              <div className="relative p-8">
                <button onClick={handleCloseModals}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors">
                  <FaTimes size={24} />
                </button>
                <div className="flex items-center gap-4 mb-6">
                  <img src={selectedPlan.image} alt={selectedPlan.title}
                    className="w-20 h-20 object-cover rounded-lg" />
                  <div>
                    <h2 className="text-2xl font-bold">{selectedPlan.title}</h2>
                    <p className="text-gray-600">{selectedPlan.surface} • {selectedPlan.chambres} chambres</p>
                  </div>
                </div>
                <form onSubmit={handleSubmitOrder} className="space-y-4">
                  {[
                    { name: 'name',  label: 'Nom complet', type: 'text',  placeholder: 'Jean Dupont'      },
                    { name: 'email', label: 'Email',        type: 'email', placeholder: 'jean@example.com' },
                    { name: 'phone', label: 'Téléphone',    type: 'tel',   placeholder: '+243 XXX XXX XXX' },
                  ].map(({ name, label, type, placeholder }) => (
                    <div key={name}>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{label} *</label>
                      <input type={type} name={name} value={formData[name]}
                        onChange={handleInputChange} required placeholder={placeholder}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message (optionnel)</label>
                    <textarea name="comment" value={formData.comment} onChange={handleInputChange} rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Précisez vos besoins, modifications souhaitées..." />
                  </div>
                  <button type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl
                      font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg transform hover:-translate-y-1">
                    Confirmer la commande
                  </button>
                </form>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  En soumettant ce formulaire, vous acceptez d'être contacté par notre équipe.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PagePlans;
