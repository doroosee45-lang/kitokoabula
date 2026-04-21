import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import * as images from '../../assets/images'; 
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulation de connexion
    if (email && password) {
      toast.success('Connexion réussie !');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } else {
      toast.error('Veuillez remplir tous les champs');
    }
  };

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-600">
      <Toaster position="top-right" />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white text-center">
              <img 
                src={images.projet2}
                alt="INNOV'CONSULT" 
                className="h-16 mx-auto mb-4"
              />
              <h2 className="text-2xl font-bold">Espace Client</h2>
              <p className="text-blue-100">Connectez-vous à votre compte</p>
            </div>
            
            {/* Form */}
            <div className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaEnvelope className="text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="exemple@email.com"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <FaLock className="text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="••••••••"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? (
                        <FaEyeSlash className="text-gray-400 hover:text-gray-600" />
                      ) : (
                        <FaEye className="text-gray-400 hover:text-gray-600" />
                      )}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-600">Se souvenir de moi</span>
                  </label>
                  
                  {/* FIX: <a href="#"> remplacé par <button> pour l'accessibilité */}
                  <button
                    type="button"
                    onClick={() => toast('Fonctionnalité à venir', { icon: 'ℹ️' })}
                    className="text-sm text-blue-600 hover:text-blue-700 bg-transparent border-none cursor-pointer"
                  >
                    Mot de passe oublié ?
                  </button>
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors duration-300 font-semibold text-lg"
                > Se Connecter
                </button>
              </form>
               <div className="mt-6 text-center">
                              <p className="text-sm text-gray-600">
                                Vous avez pas un compte ?{' '}
                                <Link to="/register" className="font-medium text-blue-600 hover:text-blue-700">
                                  S'inscrire 
                                </Link>
                              </p>
                            </div>
              {/* Demo Accounts */}
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">Comptes de démonstration</span>
                  </div>
                </div>
                
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    { role: 'Admin', email: 'admin@innov-consult.fr' },
                    { role: 'Architecte', email: 'architecte@innov-consult.fr' },
                    { role: 'Ingénieur', email: 'ingenieur@innov-consult.fr' },
                    { role: 'Comptable', email: 'comptable@innov-consult.fr' }
                  ].map((account, index) => (
                    <button
                      key={index}
                      onClick={() => setEmail(account.email)}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-colors duration-300"
                    >
                      <div className="font-medium">{account.role}</div>
                      <div className="text-xs text-gray-500 truncate">{account.email}</div>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-center text-gray-500 mt-3">
                  Mot de passe pour tous : 123456
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;