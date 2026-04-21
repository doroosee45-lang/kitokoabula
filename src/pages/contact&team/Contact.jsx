import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaCheckCircle, FaPaperPlane } from 'react-icons/fa';
import axios from 'axios';
import * as images from '../../assets/images';

const contactInfo = [
  { icon: FaPhone,        title: 'Téléphone', content: '+216 55 550 359',                    link: 'tel:+21655550359' },
  { icon: FaEnvelope,     title: 'Email',     content: 'contact@innov-consult.fr',            link: 'mailto:contact@innov-consult.fr' },
  { icon: FaMapMarkerAlt, title: 'Adresse',   content: "123 Avenue de l'Innovation, Paris",  link: 'https://maps.google.com' },
  { icon: FaClock,        title: 'Horaires',  content: 'Lun-Ven : 9h00 - 18h00',             link: null },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [senderName, setSenderName] = useState('');

  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/contact', data);
      setSenderName(data.name.split(' ')[0]);
      setSubmitted(true);
      reset();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'envoi. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">

       {/* Hero Section */}
{/* Hero Section avec deux images de fond animées et overlay sombre */}
<section className="relative h-[550px] flex items-center justify-center overflow-hidden">
  {/* Première image (gauche) */}
  <motion.div
    className="absolute top-0 left-0 w-1/2 h-full"
    animate={{
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 18,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <img
      src={images.real}  // Remplacez par votre image de gauche
      alt="Hero left"
      className="w-full h-full object-cover"
    />
  </motion.div>
  
  {/* Deuxième image (droite) */}
  <motion.div
    className="absolute top-0 right-0 w-1/2 h-full"
    animate={{
      scale: [1, 1.15, 1],
    }}
    transition={{
      duration: 22,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  >
    <img
      src={images.real} // Remplacez par votre image de droite
      alt="Hero right"
      className="w-full h-full object-cover"
    />
  </motion.div>
  
  {/* Overlay sombre (noir semi-transparent) pour la lisibilité */}
  <div className="absolute inset-0 bg-black/50"></div>
  
  {/* Contenu texte */}
  <div className="relative z-10 text-center text-white px-4">
    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl md:text-6xl font-bold mb-4"
    >
           Contactez-nous
    </motion.h1>
    <motion.p
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-xl max-w-2xl mx-auto"
    >
             Notre équipe est à votre écoute pour répondre à toutes vos questions
    </motion.p>
  </div>
</section>
      {/* ── Infos contact ── */}
      <section className="py-14 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map(({ icon: Icon, title, content, link }, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}
                className="bg-white p-6 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-base font-bold mb-1 text-gray-800">{title}</h3>
                {link ? (
                  <a href={link} className="text-sm text-gray-500 hover:text-blue-600 transition-colors">{content}</a>
                ) : (
                  <p className="text-sm text-gray-500">{content}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Formulaire + Carte ── */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

            {/* Formulaire */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-2 text-gray-800">Envoyez-nous un message</h2>
              <p className="text-gray-500 mb-8">Remplissez le formulaire et nous vous répondrons sous 24h.</p>

              {/* ── Confirmation après envoi ── */}
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, delay: 0.15 }}
                    className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5"
                  >
                    <FaCheckCircle className="text-green-500 text-4xl" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">
                    Merci {senderName} !
                  </h3>
                  <p className="text-gray-600 mb-2">
                    Votre message a bien été envoyé.
                  </p>
                  <p className="text-gray-500 text-sm mb-8">
                    Notre équipe vous répondra dans les plus brefs délais (sous 24h).
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 border-2 border-green-500 text-green-600 rounded-xl font-semibold hover:bg-green-500 hover:text-white transition-all duration-200"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                /* ── Formulaire ── */
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Nom complet *</label>
                      <input type="text"
                        {...register('name', { required: 'Le nom est requis' })}
                        placeholder="Jean Dupont"
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-colors ${errors.name ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                      <input type="email"
                        {...register('email', {
                          required: "L'email est requis",
                          pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Email invalide' }
                        })}
                        placeholder="jean@exemple.com"
                        className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-colors ${errors.email ? 'border-red-400' : 'border-gray-200'}`} />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                    <input type="tel"
                      {...register('phone')}
                      placeholder="+216 XX XXX XXX"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Sujet *</label>
                    <select
                      {...register('subject', { required: 'Le sujet est requis' })}
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 transition-colors bg-white ${errors.subject ? 'border-red-400' : 'border-gray-200'}`}>
                      <option value="">Sélectionnez un sujet</option>
                      <option value="devis">Demande de devis</option>
                      <option value="info">Demande d'information</option>
                      <option value="projet">Proposition de projet</option>
                      <option value="partenariat">Partenariat</option>
                      <option value="autre">Autre</option>
                    </select>
                    {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                    <textarea rows="5"
                      {...register('message', { required: 'Le message est requis' })}
                      placeholder="Décrivez votre besoin..."
                      className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-blue-500 resize-none transition-colors ${errors.message ? 'border-red-400' : 'border-gray-200'}`} />
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                  </div>

                  <button type="submit" disabled={loading}
                    className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-200 ${
                      loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200'}`}>
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <FaPaperPlane />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Carte */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }} viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-2 text-gray-800">Notre localisation</h2>
              <p className="text-gray-500 mb-8">Venez nous rencontrer dans nos locaux.</p>

              <div className="rounded-2xl overflow-hidden shadow-lg h-80 mb-8">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937604!2d2.292292615509614!3d48.85837007928746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e2964e34e2d%3A0x8ddca9ee380ef7e0!2sTour%20Eiffel!5e0!3m2!1sfr!2sfr!4v1647846578945!5m2!1sfr!2sfr"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Google Maps"
                />
              </div>

              <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
                <h3 className="text-lg font-bold text-gray-800 mb-2">Besoin d'une réponse rapide ?</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Pour une demande urgente, contactez-nous directement par téléphone.
                </p>
                <a href="tel:+21655550359"
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                  <FaPhone />
                  +216 55 550 359
                </a>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Contact;