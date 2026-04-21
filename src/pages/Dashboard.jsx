// import React, { useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { 
//   FaProjectDiagram, FaUsers, FaFileInvoice, 
//   FaChartLine, FaBell, FaSearch,
//   FaPlus, FaEye, FaEdit, FaTrash,
//   FaTimes, FaUpload, FaUserCircle,
//   FaCheckCircle, FaClock, FaExclamationTriangle,
//   FaFilePdf, FaFileExcel, FaFileWord, FaFileImage,
//   FaDownload, FaFile, FaEuroSign, FaChartPie,
//   FaFolder, FaFolderOpen, FaFileAlt, FaFileArchive
// } from 'react-icons/fa';
// import {
//   Chart as ChartJS,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement
// } from 'chart.js';
// import { Line, Bar, Doughnut } from 'react-chartjs-2';

// // Enregistrement des composants ChartJS
// ChartJS.register(
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   LineElement,
//   BarElement,
//   Title,
//   Tooltip,
//   Legend,
//   ArcElement
// );

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState('overview');
//   const [showAddProject, setShowAddProject] = useState(false);
//   const [showAddClient, setShowAddClient] = useState(false);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedProject, setSelectedProject] = useState(null);
//   const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
//   const [showViewModal, setShowViewModal] = useState(null);
//   const [showEditModal, setShowEditModal] = useState(null);
//   const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  
//   // États pour les documents
//   const [documents, setDocuments] = useState([
//     { id: 1, name: 'Contrat_Tour_Horizons.pdf', type: 'pdf', size: '2.5 MB', project: 'Tour Horizons', date: '2024-03-15', uploadedBy: 'Thomas Bernard' },
//     { id: 2, name: 'Plan_Pont_Liberté.dwg', type: 'dwg', size: '15 MB', project: 'Pont de la Liberté', date: '2024-03-14', uploadedBy: 'Marie Dubois' },
//     { id: 3, name: 'Budget_Ferme_AgriTech.xlsx', type: 'excel', size: '1.2 MB', project: 'Ferme AgriTech', date: '2024-03-13', uploadedBy: 'Claire Petit' },
//     { id: 4, name: 'Rapport_Echangeur_Est.docx', type: 'word', size: '3.8 MB', project: 'Échangeur Est', date: '2024-03-12', uploadedBy: 'Pierre Moreau' },
//     { id: 5, name: 'Photo_Ferme_Aquacole.jpg', type: 'image', size: '5.2 MB', project: 'Ferme Aquacole', date: '2024-03-11', uploadedBy: 'Sophie Martin' },
//   ]);

//   const [folders, setFolders] = useState([
//     { id: 1, name: 'Contrats', count: 3, color: 'blue' },
//     { id: 2, name: 'Plans techniques', count: 5, color: 'green' },
//     { id: 3, name: 'Rapports', count: 2, color: 'purple' },
//     { id: 4, name: 'Photos', count: 8, color: 'orange' },
//   ]);

//   const [selectedFolder, setSelectedFolder] = useState(null);
//   const [showUploadModal, setShowUploadModal] = useState(false);
//   const [showNewFolderModal, setShowNewFolderModal] = useState(false);
//   const [dragActive, setDragActive] = useState(false);
//   const fileInputRef = useRef(null);

//   // Données des graphiques
//   const revenueData = {
//     labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
//     datasets: [
//       {
//         label: 'Revenus 2024',
//         data: [450000, 520000, 480000, 610000, 580000, 650000],
//         borderColor: 'rgb(59, 130, 246)',
//         backgroundColor: 'rgba(59, 130, 246, 0.1)',
//         tension: 0.4
//       }
//     ]
//   };

//   const financialDistribution = {
//     labels: ['Architecture', 'BTP', 'Transport', 'Agro', 'Digital'],
//     datasets: [
//       {
//         data: [85000000, 120000000, 45000000, 40000000, 35000000],
//         backgroundColor: [
//           'rgba(59, 130, 246, 0.8)',
//           'rgba(16, 185, 129, 0.8)',
//           'rgba(245, 158, 11, 0.8)',
//           'rgba(139, 92, 246, 0.8)',
//           'rgba(236, 72, 153, 0.8)'
//         ]
//       }
//     ]
//   };

//   const projectDistribution = {
//     labels: ['Architecture', 'BTP', 'Transport', 'Agro', 'Digital'],
//     datasets: [
//       {
//         data: [8, 6, 4, 3, 5],
//         backgroundColor: [
//           'rgba(59, 130, 246, 0.8)',
//           'rgba(16, 185, 129, 0.8)',
//           'rgba(245, 158, 11, 0.8)',
//           'rgba(139, 92, 246, 0.8)',
//           'rgba(236, 72, 153, 0.8)'
//         ]
//       }
//     ]
//   };

//   const performanceData = {
//     labels: ['Architecture', 'BTP', 'Transport', 'Agro', 'Digital'],
//     datasets: [
//       {
//         label: 'Performance (%)',
//         data: [92, 88, 85, 90, 95],
//         backgroundColor: 'rgba(59, 130, 246, 0.8)'
//       }
//     ]
//   };

//   // Données simulées avec état
//   const [projects, setProjects] = useState([
//     { id: 1, name: 'Tour Horizons', client: 'Groupe Horizon', budget: 85000000, progress: 75, status: 'En cours', department: 'Architecture', engineer: 'Thomas Bernard', description: 'Construction d\'une tour de 45 étages' },
//     { id: 2, name: 'Pont de la Liberté', client: 'Métropole Lyon', budget: 120000000, progress: 45, status: 'En cours', department: 'BTP', engineer: 'Marie Dubois', description: 'Construction d\'un pont suspendu' },
//     { id: 3, name: 'Échangeur Est', client: 'DIR Méditerranée', budget: 45000000, progress: 100, status: 'Terminé', department: 'Transport', engineer: 'Pierre Moreau', description: 'Réaménagement de l\'échangeur autoroutier' },
//     { id: 4, name: 'Ferme AgriTech', client: 'Coopérative Normande', budget: 15000000, progress: 90, status: 'En cours', department: 'Agro', engineer: 'Claire Petit', description: 'Ferme verticale automatisée' },
//     { id: 5, name: 'Ferme Aquacole', client: 'Océan SA', budget: 25000000, progress: 30, status: 'En cours', department: 'Agro', engineer: 'Sophie Martin', description: 'Ferme piscicole en mer' }
//   ]);

//   const [clients, setClients] = useState([
//     { id: 1, name: 'Groupe Horizon', projects: 3, totalBudget: 125000000, lastContact: '2024-03-15', email: 'contact@groupehorizon.com', phone: '+33 1 23 45 67 89' },
//     { id: 2, name: 'Métropole Lyon', projects: 2, totalBudget: 180000000, lastContact: '2024-03-14', email: 'marchespublics@grandlyon.com', phone: '+33 4 78 12 34 56' },
//     { id: 3, name: 'DIR Méditerranée', projects: 1, totalBudget: 45000000, lastContact: '2024-03-10', email: 'contact@dir-mediterranee.fr', phone: '+33 4 91 23 45 67' }
//   ]);

//   const statsCards = [
//     { label: 'Projets Actifs', value: projects.filter(p => p.status === 'En cours').length.toString(), change: '+12%', icon: <FaProjectDiagram size={24} />, color: 'blue' },
//     { label: 'Clients', value: clients.length.toString(), change: '+8%', icon: <FaUsers size={24} />, color: 'green' },
//     { label: 'Chiffre d\'affaires', value: '2.4M€', change: '+15%', icon: <FaFileInvoice size={24} />, color: 'purple' },
//     { label: 'Performance', value: '94%', change: '+5%', icon: <FaChartLine size={24} />, color: 'orange' }
//   ];

//   const tabs = [
//     { id: 'overview', label: 'Vue d\'ensemble' },
//     { id: 'projects', label: 'Projets' },
//     { id: 'clients', label: 'Clients' },
//     { id: 'financial', label: 'Finances' },
//     { id: 'documents', label: 'Documents' }
//   ];

//   // Fonctions utilitaires
//   const formatBudget = (budget) => {
//     return new Intl.NumberFormat('fr-FR', {
//       style: 'currency',
//       currency: 'EUR',
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 0
//     }).format(budget);
//   };

//   const getStatusColor = (status) => {
//     return status === 'Terminé' 
//       ? 'bg-green-100 text-green-700 border-green-200' 
//       : 'bg-yellow-100 text-yellow-700 border-yellow-200';
//   };

//   const getStatusIcon = (status) => {
//     return status === 'Terminé' 
//       ? <FaCheckCircle className="inline mr-1" size={12} />
//       : <FaClock className="inline mr-1" size={12} />;
//   };

//   const getFileIcon = (type) => {
//     switch(type) {
//       case 'pdf': return <FaFilePdf className="text-red-500" size={20} />;
//       case 'excel': return <FaFileExcel className="text-green-600" size={20} />;
//       case 'word': return <FaFileWord className="text-blue-600" size={20} />;
//       case 'image': return <FaFileImage className="text-purple-500" size={20} />;
//       case 'dwg': return <FaFileArchive className="text-orange-500" size={20} />;
//       default: return <FaFileAlt className="text-gray-500" size={20} />;
//     }
//   };

//   const showNotification = (message, type = 'success') => {
//     setNotification({ show: true, message, type });
//     setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
//   };

//   // Actions CRUD pour les projets
//   const handleViewProject = (project) => {
//     setShowViewModal(project);
//   };

//   const handleEditProject = (project) => {
//     setSelectedProject(project);
//     setShowEditModal(project);
//   };

//   const handleDeleteProject = (projectId) => {
//     setShowDeleteConfirm({ type: 'project', id: projectId });
//   };

//   const confirmDeleteProject = () => {
//     setProjects(projects.filter(p => p.id !== showDeleteConfirm.id));
//     setShowDeleteConfirm(null);
//     showNotification('Projet supprimé avec succès', 'success');
//   };

//   const handleSaveEdit = (editedProject) => {
//     setProjects(projects.map(p => 
//       p.id === editedProject.id ? editedProject : p
//     ));
//     setShowEditModal(null);
//     setSelectedProject(null);
//     showNotification('Projet modifié avec succès', 'success');
//   };

//   const handleAddProject = (newProject) => {
//     const project = {
//       id: projects.length + 1,
//       ...newProject,
//       progress: 0,
//       status: 'En cours'
//     };
//     setProjects([...projects, project]);
//     setShowAddProject(false);
//     showNotification('Projet créé avec succès', 'success');
//   };

//   // Actions CRUD pour les clients
//   const handleViewClient = (client) => {
//     setShowViewModal(client);
//   };

//   const handleAddClient = (newClient) => {
//     const client = {
//       id: clients.length + 1,
//       ...newClient,
//       projects: 0,
//       totalBudget: 0
//     };
//     setClients([...clients, client]);
//     setShowAddClient(false);
//     showNotification('Client ajouté avec succès', 'success');
//   };

//   // Actions pour les documents
//   const handleDownloadDocument = (doc) => {
//     showNotification(`Téléchargement de ${doc.name}...`, 'success');
//     const link = document.createElement('a');
//     link.href = '#';
//     link.download = doc.name;
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   const handleDeleteDocument = (docId) => {
//     setShowDeleteConfirm({ type: 'document', id: docId });
//   };

//   const confirmDeleteDocument = () => {
//     setDocuments(documents.filter(d => d.id !== showDeleteConfirm.id));
//     setShowDeleteConfirm(null);
//     showNotification('Document supprimé avec succès', 'success');
//   };

//   const handleUploadFiles = (files) => {
//     const newDocuments = Array.from(files).map((file, index) => ({
//       id: documents.length + index + 1,
//       name: file.name,
//       type: file.name.split('.').pop(),
//       size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
//       project: 'Non assigné',
//       date: new Date().toISOString().split('T')[0],
//       uploadedBy: 'Archi Abula'
//     }));
    
//     setDocuments([...documents, ...newDocuments]);
//     showNotification(`${files.length} fichier(s) uploadé(s) avec succès`, 'success');
//     setShowUploadModal(false);
//   };

//   const handleDrag = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (e.type === "dragenter" || e.type === "dragover") {
//       setDragActive(true);
//     } else if (e.type === "dragleave") {
//       setDragActive(false);
//     }
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setDragActive(false);
//     if (e.dataTransfer.files && e.dataTransfer.files[0]) {
//       handleUploadFiles(e.dataTransfer.files);
//     }
//   };

//   const handleFileSelect = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       handleUploadFiles(e.target.files);
//     }
//   };

//   const handleCreateFolder = (folderName) => {
//     const newFolder = {
//       id: folders.length + 1,
//       name: folderName,
//       count: 0,
//       color: ['blue', 'green', 'purple', 'orange', 'red'][Math.floor(Math.random() * 5)]
//     };
//     setFolders([...folders, newFolder]);
//     setShowNewFolderModal(false);
//     showNotification('Dossier créé avec succès', 'success');
//   };

//   const filteredProjects = projects.filter(project =>
//     project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     project.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     project.engineer.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const filteredDocuments = documents.filter(doc => {
//     const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          doc.project.toLowerCase().includes(searchTerm.toLowerCase());
    
//     if (selectedFolder) {
//       const folderFilters = {
//         'Contrats': doc.name.includes('Contrat'),
//         'Plans techniques': doc.type === 'dwg',
//         'Rapports': doc.type === 'pdf' && doc.name.includes('Rapport'),
//         'Photos': doc.type === 'image'
//       };
//       return matchesSearch && folderFilters[selectedFolder.name];
//     }
//     return matchesSearch;
//   });

//   const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0);
//   const completedProjects = projects.filter(p => p.status === 'Terminé').length;
//   const averageProgress = Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Notification */}
//       <AnimatePresence>
//         {notification.show && (
//           <motion.div
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -50 }}
//             className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
//               notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
//             } text-white`}
//           >
//             {notification.message}
//           </motion.div>
//         )}
//       </AnimatePresence>

//       {/* Header */}
//       <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-40">
//         <div className="container mx-auto px-4 py-4">
//           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//             <div>
//               <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//                 Tableau de Bord
//               </h1>
//               <p className="text-sm text-gray-600">Bienvenue dans votre espace de gestion</p>
//             </div>
            
//             <div className="flex items-center gap-4 w-full md:w-auto">
//               <div className="relative flex-1 md:flex-none md:w-64">
//                 <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
//                 <input
//                   type="text"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   placeholder="Rechercher..."
//                   className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                 />
//               </div>

//               <button className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">
//                 <FaBell size={20} />
//                 <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
//               </button>

//               <div className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
//                   <FaUserCircle className="text-white text-2xl" />
//                 </div>
//                 <div className="hidden lg:block">
//                   <p className="font-semibold text-gray-800">Archi Abula</p>
//                   <p className="text-xs text-gray-500">Administrateur</p>
//                 </div>
//               </div>

//               <button
//                 onClick={() => navigate('/admindashboard')}
//                 className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
//               >
//                 <span>Admin</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main className="container mx-auto px-4 py-8 pt-32">
//         {/* Tabs */}
//         <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
//           {tabs.map(tab => (
//             <button
//               key={tab.id}
//               onClick={() => {
//                 setActiveTab(tab.id);
//                 if (tab.id !== 'documents') {
//                   setSelectedFolder(null);
//                 }
//               }}
//               className={`px-6 py-2.5 rounded-xl whitespace-nowrap font-medium transition-all duration-300 ${
//                 activeTab === tab.id
//                   ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
//                   : 'bg-white text-gray-600 hover:bg-gray-50 hover:shadow-md'
//               }`}
//             >
//               {tab.label}
//             </button>
//           ))}
//         </div>

//         {/* Tab Content */}
//         <AnimatePresence mode="wait">
//           {activeTab === 'overview' && (
//             <motion.div
//               key="overview"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//               className="space-y-8"
//             >
//               {/* Stats Cards */}
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                 {statsCards.map((stat, index) => (
//                   <motion.div
//                     key={index}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3, delay: index * 0.1 }}
//                     className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6"
//                   >
//                     <div className="flex justify-between items-start mb-4">
//                       <div className={`p-3 bg-${stat.color}-50 rounded-xl text-${stat.color}-600 group-hover:scale-110 transition-transform duration-300`}>
//                         {stat.icon}
//                       </div>
//                       <span className={`text-sm font-semibold text-${stat.color}-600 bg-${stat.color}-50 px-3 py-1 rounded-full`}>
//                         {stat.change}
//                       </span>
//                     </div>
//                     <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
//                     <p className="text-gray-500">{stat.label}</p>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Charts */}
//               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//                 <motion.div
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.3, delay: 0.4 }}
//                   className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <h3 className="text-lg font-bold text-gray-800 mb-4">Évolution des revenus</h3>
//                   <Line data={revenueData} options={{ 
//                     responsive: true,
//                     plugins: {
//                       legend: {
//                         display: false
//                       }
//                     }
//                   }} />
//                 </motion.div>
                
//                 <motion.div
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ duration: 0.3, delay: 0.5 }}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <h3 className="text-lg font-bold text-gray-800 mb-4">Répartition par secteur</h3>
//                   <Doughnut data={projectDistribution} options={{ 
//                     responsive: true,
//                     plugins: {
//                       legend: {
//                         position: 'bottom'
//                       }
//                     }
//                   }} />
//                 </motion.div>
//               </div>

//               {/* Performance par département */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.3, delay: 0.6 }}
//                 className="bg-white rounded-2xl shadow-lg p-6"
//               >
//                 <h3 className="text-lg font-bold text-gray-800 mb-4">Performance par département</h3>
//                 <Bar data={performanceData} options={{ 
//                   responsive: true,
//                   plugins: {
//                     legend: {
//                       display: false
//                     }
//                   }
//                 }} />
//               </motion.div>

//               {/* Projets récents */}
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.3, delay: 0.7 }}
//                 className="bg-white rounded-2xl shadow-lg p-6"
//               >
//                 <div className="flex justify-between items-center mb-6">
//                   <h3 className="text-lg font-bold text-gray-800">Projets récents</h3>
//                   <button 
//                     onClick={() => setActiveTab('projects')}
//                     className="text-blue-600 hover:text-blue-700 text-sm font-semibold hover:underline"
//                   >
//                     Voir tout
//                   </button>
//                 </div>
                
//                 <div className="overflow-x-auto">
//                   <table className="w-full">
//                     <thead>
//                       <tr className="border-b border-gray-200">
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Projet</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Client</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Budget</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Avancement</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {projects.slice(0, 3).map(project => (
//                         <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
//                           <td className="py-3 px-4 font-medium">{project.name}</td>
//                           <td className="py-3 px-4 text-gray-600">{project.client}</td>
//                           <td className="py-3 px-4 text-gray-600">{formatBudget(project.budget)}</td>
//                           <td className="py-3 px-4">
//                             <div className="flex items-center gap-3">
//                               <div className="w-24 bg-gray-200 rounded-full h-2">
//                                 <div 
//                                   className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2 transition-all duration-300" 
//                                   style={{ width: `${project.progress}%` }}
//                                 ></div>
//                               </div>
//                               <span className="text-sm text-gray-600">{project.progress}%</span>
//                             </div>
//                           </td>
//                           <td className="py-3 px-4">
//                             <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center ${getStatusColor(project.status)}`}>
//                               {getStatusIcon(project.status)}
//                               {project.status}
//                             </span>
//                           </td>
//                           <td className="py-3 px-4">
//                             <div className="flex gap-2">
//                               <button 
//                                 onClick={() => handleViewProject(project)}
//                                 className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
//                                 title="Voir"
//                               >
//                                 <FaEye size={16} />
//                               </button>
//                               <button 
//                                 onClick={() => handleEditProject(project)}
//                                 className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
//                                 title="Modifier"
//                               >
//                                 <FaEdit size={16} />
//                               </button>
//                               <button 
//                                 onClick={() => handleDeleteProject(project.id)}
//                                 className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
//                                 title="Supprimer"
//                               >
//                                 <FaTrash size={16} />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}

//           {/* Projects Tab */}
//           {activeTab === 'projects' && (
//             <motion.div
//               key="projects"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="bg-white rounded-2xl shadow-lg p-6">
//                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
//                   <h3 className="text-lg font-bold text-gray-800">Gestion des projets</h3>
//                   <button 
//                     onClick={() => setShowAddProject(true)}
//                     className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
//                   >
//                     <FaPlus size={16} />
//                     <span>Nouveau projet</span>
//                   </button>
//                 </div>
                
//                 <div className="overflow-x-auto">
//                   <table className="w-full">
//                     <thead>
//                       <tr className="border-b border-gray-200">
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">ID</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Nom du projet</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Client</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Département</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Ingénieur</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Budget</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Avancement</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
//                         <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {filteredProjects.map(project => (
//                         <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
//                           <td className="py-3 px-4 text-gray-600">#{project.id}</td>
//                           <td className="py-3 px-4 font-medium">{project.name}</td>
//                           <td className="py-3 px-4 text-gray-600">{project.client}</td>
//                           <td className="py-3 px-4 text-gray-600">{project.department}</td>
//                           <td className="py-3 px-4 text-gray-600">{project.engineer}</td>
//                           <td className="py-3 px-4 text-gray-600">{formatBudget(project.budget)}</td>
//                           <td className="py-3 px-4">
//                             <div className="flex items-center gap-3">
//                               <div className="w-20 bg-gray-200 rounded-full h-2">
//                                 <div 
//                                   className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2" 
//                                   style={{ width: `${project.progress}%` }}
//                                 ></div>
//                               </div>
//                               <span className="text-sm text-gray-600">{project.progress}%</span>
//                             </div>
//                           </td>
//                           <td className="py-3 px-4">
//                             <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center w-fit ${getStatusColor(project.status)}`}>
//                               {getStatusIcon(project.status)}
//                               {project.status}
//                             </span>
//                           </td>
//                           <td className="py-3 px-4">
//                             <div className="flex gap-2">
//                               <button 
//                                 onClick={() => handleViewProject(project)}
//                                 className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
//                                 title="Voir"
//                               >
//                                 <FaEye size={16} />
//                               </button>
//                               <button 
//                                 onClick={() => handleEditProject(project)}
//                                 className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
//                                 title="Modifier"
//                               >
//                                 <FaEdit size={16} />
//                               </button>
//                               <button 
//                                 onClick={() => handleDeleteProject(project.id)}
//                                 className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
//                                 title="Supprimer"
//                               >
//                                 <FaTrash size={16} />
//                               </button>
//                             </div>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </table>
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {/* Clients Tab */}
//           {activeTab === 'clients' && (
//             <motion.div
//               key="clients"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="bg-white rounded-2xl shadow-lg p-6">
//                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
//                   <h3 className="text-lg font-bold text-gray-800">Gestion des clients</h3>
//                   <button 
//                     onClick={() => setShowAddClient(true)}
//                     className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
//                   >
//                     <FaPlus size={16} />
//                     <span>Nouveau client</span>
//                   </button>
//                 </div>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//                   {clients.map(client => (
//                     <motion.div
//                       key={client.id}
//                       initial={{ opacity: 0, scale: 0.95 }}
//                       animate={{ opacity: 1, scale: 1 }}
//                       transition={{ duration: 0.3 }}
//                       className="group border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
//                     >
//                       <div className="flex items-center gap-4 mb-4">
//                         <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
//                           {client.name.charAt(0)}
//                         </div>
//                         <div>
//                           <h4 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
//                             {client.name}
//                           </h4>
//                           <p className="text-sm text-gray-500">ID: #{client.id}</p>
//                         </div>
//                       </div>
                      
//                       <div className="space-y-2 mb-4">
//                         <p className="text-gray-600">
//                           <span className="font-semibold">Projets:</span> {client.projects}
//                         </p>
//                         <p className="text-gray-600">
//                           <span className="font-semibold">Budget total:</span> {formatBudget(client.totalBudget)}
//                         </p>
//                         <p className="text-gray-600">
//                           <span className="font-semibold">Dernier contact:</span> {new Date(client.lastContact).toLocaleDateString('fr-FR')}
//                         </p>
//                         <p className="text-gray-600">
//                           <span className="font-semibold">Email:</span> {client.email}
//                         </p>
//                         <p className="text-gray-600">
//                           <span className="font-semibold">Téléphone:</span> {client.phone}
//                         </p>
//                       </div>
                      
//                       <button 
//                         onClick={() => handleViewClient(client)}
//                         className="w-full px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-all duration-300 font-medium"
//                       >
//                         Voir les détails
//                       </button>
//                     </motion.div>
//                   ))}
//                 </div>
//               </div>
//             </motion.div>
//           )}

//           {/* Financial Tab */}
//           {activeTab === 'financial' && (
//             <motion.div
//               key="financial"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//               className="space-y-6"
//             >
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.1 }}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-blue-100 rounded-xl">
//                       <FaEuroSign className="text-blue-600 text-2xl" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500">Budget total</p>
//                       <p className="text-2xl font-bold text-gray-800">{formatBudget(totalBudget)}</p>
//                     </div>
//                   </div>
//                 </motion.div>

//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.2 }}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-green-100 rounded-xl">
//                       <FaCheckCircle className="text-green-600 text-2xl" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500">Projets terminés</p>
//                       <p className="text-2xl font-bold text-gray-800">{completedProjects}</p>
//                     </div>
//                   </div>
//                 </motion.div>

//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: 0.3 }}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <div className="flex items-center gap-4">
//                     <div className="p-3 bg-purple-100 rounded-xl">
//                       <FaChartLine className="text-purple-600 text-2xl" />
//                     </div>
//                     <div>
//                       <p className="text-sm text-gray-500">Avancement moyen</p>
//                       <p className="text-2xl font-bold text-gray-800">{averageProgress}%</p>
//                     </div>
//                   </div>
//                 </motion.div>
//               </div>

//               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 <motion.div
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.4 }}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <h3 className="text-lg font-bold text-gray-800 mb-4">Répartition du budget par secteur</h3>
//                   <Doughnut 
//                     data={financialDistribution} 
//                     options={{ 
//                       responsive: true,
//                       plugins: {
//                         legend: {
//                           position: 'bottom'
//                         },
//                         tooltip: {
//                           callbacks: {
//                             label: (context) => {
//                               const value = context.raw;
//                               return `${context.label}: ${formatBudget(value)}`;
//                             }
//                           }
//                         }
//                       }
//                     }} 
//                   />
//                 </motion.div>

//                 <motion.div
//                   initial={{ opacity: 0, x: 20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.5 }}
//                   className="bg-white rounded-2xl shadow-lg p-6"
//                 >
//                   <h3 className="text-lg font-bold text-gray-800 mb-4">Détail des budgets par projet</h3>
//                   <div className="space-y-4 max-h-96 overflow-y-auto">
//                     {projects.map(project => (
//                       <div key={project.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
//                         <div>
//                           <p className="font-medium">{project.name}</p>
//                           <p className="text-sm text-gray-500">{project.client}</p>
//                         </div>
//                         <div className="text-right">
//                           <p className="font-bold text-blue-600">{formatBudget(project.budget)}</p>
//                           <p className="text-sm text-gray-500">{project.progress}%</p>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </motion.div>
//               </div>
//             </motion.div>
//           )}

//           {/* Documents Tab */}
//           {activeTab === 'documents' && (
//             <motion.div
//               key="documents"
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -20 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="bg-white rounded-2xl shadow-lg p-6">
//                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
//                   <div>
//                     <h3 className="text-lg font-bold text-gray-800">Gestion des documents</h3>
//                     {selectedFolder && (
//                       <p className="text-sm text-gray-500 mt-1">
//                         Dossier : <span className="font-medium text-blue-600">{selectedFolder.name}</span>
//                         <button 
//                           onClick={() => setSelectedFolder(null)}
//                           className="ml-2 text-xs text-gray-400 hover:text-gray-600"
//                         >
//                           (Retour)
//                         </button>
//                       </p>
//                     )}
//                   </div>
//                   <div className="flex gap-3">
//                     <button 
//                       onClick={() => setShowUploadModal(true)}
//                       className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300"
//                     >
//                       <FaUpload size={16} />
//                       <span>Uploader</span>
//                     </button>
//                     <button 
//                       onClick={() => setShowNewFolderModal(true)}
//                       className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
//                     >
//                       <FaPlus size={16} />
//                       <span>Nouveau dossier</span>
//                     </button>
//                   </div>
//                 </div>

//                 {!selectedFolder && (
//                   <div className="mb-8">
//                     <h4 className="text-sm font-semibold text-gray-600 mb-4">Dossiers</h4>
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                       {folders.map(folder => (
//                         <motion.div
//                           key={folder.id}
//                           whileHover={{ scale: 1.02 }}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={() => setSelectedFolder(folder)}
//                           className="cursor-pointer bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300"
//                         >
//                           <div className={`w-12 h-12 bg-${folder.color}-100 rounded-xl flex items-center justify-center mb-3`}>
//                             <FaFolder className={`text-${folder.color}-600 text-2xl`} />
//                           </div>
//                           <h5 className="font-semibold text-gray-800">{folder.name}</h5>
//                           <p className="text-xs text-gray-500">{folder.count} documents</p>
//                         </motion.div>
//                       ))}
//                     </div>
//                   </div>
//                 )}

//                 {!selectedFolder && (
//                   <div className="mb-8">
//                     <h4 className="text-sm font-semibold text-gray-600 mb-4">Upload rapide</h4>
//                     <div 
//                       className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
//                         dragActive 
//                           ? 'border-blue-500 bg-blue-50' 
//                           : 'border-gray-300 hover:border-blue-500 bg-gray-50'
//                       }`}
//                       onDragEnter={handleDrag}
//                       onDragLeave={handleDrag}
//                       onDragOver={handleDrag}
//                       onDrop={handleDrop}
//                       onClick={() => fileInputRef.current?.click()}
//                     >
//                       <input
//                         ref={fileInputRef}
//                         type="file"
//                         multiple
//                         className="hidden"
//                         onChange={handleFileSelect}
//                       />
//                       <FaUpload className={`mx-auto text-4xl mb-4 transition-colors duration-300 ${
//                         dragActive ? 'text-blue-500' : 'text-gray-400'
//                       }`} />
//                       <p className="text-gray-600 text-lg mb-2">
//                         {dragActive ? 'Déposez vos fichiers ici' : 'Glissez vos fichiers ici'}
//                       </p>
//                       <p className="text-gray-500 mb-4">
//                         ou cliquez pour parcourir
//                       </p>
//                       <button 
//                         type="button"
//                         className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
//                       >
//                         Parcourir
//                       </button>
//                       <p className="text-xs text-gray-400 mt-4">
//                         Formats supportés: PDF, DWG, DOCX, XLSX, JPG, PNG (Max: 50MB)
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 <div>
//                   <h4 className="text-sm font-semibold text-gray-600 mb-4">
//                     {selectedFolder ? `Documents dans "${selectedFolder.name}"` : 'Tous les documents'}
//                   </h4>
//                   <div className="overflow-x-auto">
//                     <table className="w-full">
//                       <thead>
//                         <tr className="border-b border-gray-200">
//                           <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Nom du fichier</th>
//                           <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Projet</th>
//                           <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Taille</th>
//                           <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Date d'ajout</th>
//                           <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Uploadé par</th>
//                           <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {filteredDocuments.map(doc => (
//                           <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
//                             <td className="py-3 px-4">
//                               <div className="flex items-center gap-3">
//                                 {getFileIcon(doc.type)}
//                                 <span className="font-medium">{doc.name}</span>
//                               </div>
//                             </td>
//                             <td className="py-3 px-4 text-gray-600">{doc.project}</td>
//                             <td className="py-3 px-4 text-gray-600">{doc.size}</td>
//                             <td className="py-3 px-4 text-gray-600">{new Date(doc.date).toLocaleDateString('fr-FR')}</td>
//                             <td className="py-3 px-4 text-gray-600">{doc.uploadedBy}</td>
//                             <td className="py-3 px-4">
//                               <div className="flex gap-2">
//                                 <button 
//                                   onClick={() => handleDownloadDocument(doc)}
//                                   className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
//                                   title="Télécharger"
//                                 >
//                                   <FaDownload size={16} />
//                                 </button>
//                                 <button 
//                                   onClick={() => handleDeleteDocument(doc.id)}
//                                   className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
//                                   title="Supprimer"
//                                 >
//                                   <FaTrash size={16} />
//                                 </button>
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </table>
//                   </div>

//                   {filteredDocuments.length === 0 && (
//                     <div className="text-center py-12">
//                       <FaFile className="mx-auto text-gray-300 text-5xl mb-4" />
//                       <p className="text-gray-500">Aucun document trouvé</p>
//                       {selectedFolder && (
//                         <button 
//                           onClick={() => setShowUploadModal(true)}
//                           className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
//                         >
//                           Uploader des documents
//                         </button>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//       </main>

//       {/* Modals */}
//       <AnimatePresence>
//         {showUploadModal && (
//           <UploadModal 
//             onClose={() => setShowUploadModal(false)}
//             onUpload={handleUploadFiles}
//             projects={projects}
//           />
//         )}

//         {showNewFolderModal && (
//           <NewFolderModal 
//             onClose={() => setShowNewFolderModal(false)}
//             onCreate={handleCreateFolder}
//           />
//         )}

//         {showAddProject && (
//           <AddProjectModal 
//             onClose={() => setShowAddProject(false)}
//             onSave={handleAddProject}
//           />
//         )}

//         {showAddClient && (
//           <AddClientModal 
//             onClose={() => setShowAddClient(false)}
//             onSave={handleAddClient}
//           />
//         )}

//         {showViewModal && (
//           <ViewProjectModal 
//             project={showViewModal}
//             onClose={() => setShowViewModal(null)}
//           />
//         )}

//         {showEditModal && (
//           <EditProjectModal 
//             project={showEditModal}
//             onClose={() => setShowEditModal(null)}
//             onSave={handleSaveEdit}
//           />
//         )}

//         {showDeleteConfirm && (
//           <DeleteConfirmModal 
//             onConfirm={showDeleteConfirm.type === 'document' ? confirmDeleteDocument : confirmDeleteProject}
//             onCancel={() => setShowDeleteConfirm(null)}
//             itemType={showDeleteConfirm.type}
//           />
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// // Upload Modal
// const UploadModal = ({ onClose, onUpload, projects }) => {
//   const [selectedFiles, setSelectedFiles] = useState([]);
//   const [selectedProject, setSelectedProject] = useState('');
//   const fileInputRef = useRef(null);

//   const handleFileSelect = (e) => {
//     setSelectedFiles(Array.from(e.target.files));
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setSelectedFiles(Array.from(e.dataTransfer.files));
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//   };

//   const handleUpload = () => {
//     if (selectedFiles.length > 0) {
//       onUpload(selectedFiles);
//       onClose();
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
//       >
//         <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Uploader des fichiers
//             </h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//             >
//               <FaTimes size={20} className="text-gray-500" />
//             </button>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <div className="space-y-6">
//             <div 
//               className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-500 transition-colors duration-300 bg-gray-50 cursor-pointer"
//               onDrop={handleDrop}
//               onDragOver={handleDragOver}
//               onClick={() => fileInputRef.current?.click()}
//             >
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 multiple
//                 className="hidden"
//                 onChange={handleFileSelect}
//               />
//               <FaUpload className="mx-auto text-gray-400 text-4xl mb-4" />
//               <p className="text-gray-600 text-lg mb-2">
//                 Cliquez pour sélectionner ou glissez vos fichiers
//               </p>
//               <p className="text-xs text-gray-400">
//                 Formats supportés: PDF, DWG, DOCX, XLSX, JPG, PNG
//               </p>
//             </div>

//             {selectedFiles.length > 0 && (
//               <div>
//                 <h3 className="font-semibold text-gray-700 mb-3">Fichiers sélectionnés ({selectedFiles.length})</h3>
//                 <div className="space-y-2 max-h-60 overflow-y-auto">
//                   {selectedFiles.map((file, index) => (
//                     <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
//                       <div className="flex items-center gap-3">
//                         <FaFile className="text-gray-400" />
//                         <span className="text-sm">{file.name}</span>
//                       </div>
//                       <span className="text-xs text-gray-500">
//                         {(file.size / 1024).toFixed(1)} KB
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Associer au projet
//               </label>
//               <select 
//                 value={selectedProject}
//                 onChange={(e) => setSelectedProject(e.target.value)}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//               >
//                 <option value="">Sélectionner un projet</option>
//                 {projects.map(project => (
//                   <option key={project.id} value={project.id}>{project.name}</option>
//                 ))}
//               </select>
//             </div>

//             <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300"
//               >
//                 Annuler
//               </button>
//               <button
//                 type="button"
//                 onClick={handleUpload}
//                 disabled={selectedFiles.length === 0}
//                 className={`px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 ${
//                   selectedFiles.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
//                 }`}
//               >
//                 Uploader
//               </button>
//             </div>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // New Folder Modal
// const NewFolderModal = ({ onClose, onCreate }) => {
//   const [folderName, setFolderName] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (folderName.trim()) {
//       onCreate(folderName);
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
//       >
//         <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Nouveau dossier
//             </h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//             >
//               <FaTimes size={20} className="text-gray-500" />
//             </button>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <form onSubmit={handleSubmit}>
//             <div className="mb-6">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Nom du dossier <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={folderName}
//                 onChange={(e) => setFolderName(e.target.value)}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 placeholder="Ex: Documents administratifs"
//                 autoFocus
//               />
//             </div>
            
//             <div className="flex justify-end gap-4">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300"
//               >
//                 Annuler
//               </button>
//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
//               >
//                 Créer
//               </button>
//             </div>
//           </form>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // Add Project Modal
// const AddProjectModal = ({ onClose, onSave }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     client: '',
//     budget: '',
//     department: 'Architecture & BIM',
//     engineer: '',
//     description: ''
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSave({
//       ...formData,
//       budget: parseInt(formData.budget)
//     });
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
//       >
//         <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Nouveau projet
//             </h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//             >
//               <FaTimes size={20} className="text-gray-500" />
//             </button>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Nom du projet <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                 placeholder="Ex: Tour Horizons"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Client <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.client}
//                 onChange={(e) => setFormData({...formData, client: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                 placeholder="Nom du client"
//               />
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Budget (€) <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="number"
//                   required
//                   value={formData.budget}
//                   onChange={(e) => setFormData({...formData, budget: e.target.value})}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                   placeholder="0"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Département <span className="text-red-500">*</span>
//                 </label>
//                 <select 
//                   value={formData.department}
//                   onChange={(e) => setFormData({...formData, department: e.target.value})}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                 >
//                   <option>Architecture & BIM</option>
//                   <option>BTP & Génie Civil</option>
//                   <option>Transport & Infrastructures</option>
//                   <option>Agro</option>
//                   <option>Digital & IT</option>
//                 </select>
//               </div>
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Ingénieur responsable <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.engineer}
//                 onChange={(e) => setFormData({...formData, engineer: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                 placeholder="Nom de l'ingénieur"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Description
//               </label>
//               <textarea
//                 rows="4"
//                 value={formData.description}
//                 onChange={(e) => setFormData({...formData, description: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
//                 placeholder="Description du projet..."
//               ></textarea>
//             </div>
            
//             <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300"
//               >
//                 Annuler
//               </button>
//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
//               >
//                 Créer le projet
//               </button>
//             </div>
//           </form>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // Add Client Modal
// const AddClientModal = ({ onClose, onSave }) => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     lastContact: new Date().toISOString().split('T')[0]
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSave(formData);
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
//       >
//         <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Nouveau client
//             </h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//             >
//               <FaTimes size={20} className="text-gray-500" />
//             </button>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Nom du client <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 placeholder="Ex: Entreprise SAS"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 value={formData.email}
//                 onChange={(e) => setFormData({...formData, email: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 placeholder="contact@entreprise.com"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Téléphone
//               </label>
//               <input
//                 type="tel"
//                 value={formData.phone}
//                 onChange={(e) => setFormData({...formData, phone: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 placeholder="+33 1 23 45 67 89"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Dernier contact
//               </label>
//               <input
//                 type="date"
//                 value={formData.lastContact}
//                 onChange={(e) => setFormData({...formData, lastContact: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//               />
//             </div>
            
//             <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
//               >
//                 Annuler
//               </button>
//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
//               >
//                 Ajouter
//               </button>
//             </div>
//           </form>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // View Project Modal
// const ViewProjectModal = ({ project, onClose }) => {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-lg w-full shadow-2xl"
//       >
//         <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Détails du projet
//             </h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//             >
//               <FaTimes size={20} className="text-gray-500" />
//             </button>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <div className="space-y-4">
//             <div>
//               <label className="text-sm font-medium text-gray-500">Nom du projet</label>
//               <p className="text-lg font-semibold">{project.name}</p>
//             </div>
            
//             <div>
//               <label className="text-sm font-medium text-gray-500">Client</label>
//               <p className="text-lg">{project.client}</p>
//             </div>
            
//             <div>
//               <label className="text-sm font-medium text-gray-500">Département</label>
//               <p className="text-lg">{project.department}</p>
//             </div>

//             <div>
//               <label className="text-sm font-medium text-gray-500">Ingénieur responsable</label>
//               <p className="text-lg">{project.engineer}</p>
//             </div>
            
//             <div>
//               <label className="text-sm font-medium text-gray-500">Budget</label>
//               <p className="text-lg">{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(project.budget)}</p>
//             </div>
            
//             <div>
//               <label className="text-sm font-medium text-gray-500">Avancement</label>
//               <div className="flex items-center gap-3">
//                 <div className="flex-1 bg-gray-200 rounded-full h-2">
//                   <div 
//                     className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2" 
//                     style={{ width: `${project.progress}%` }}
//                   ></div>
//                 </div>
//                 <span className="text-sm font-medium">{project.progress}%</span>
//               </div>
//             </div>
            
//             <div>
//               <label className="text-sm font-medium text-gray-500">Statut</label>
//               <p className="text-lg">
//                 <span className={`px-3 py-1 rounded-full text-sm font-semibold border inline-flex items-center ${getStatusColor(project.status)}`}>
//                   {getStatusIcon(project.status)}
//                   {project.status}
//                 </span>
//               </p>
//             </div>
            
//             {project.description && (
//               <div>
//                 <label className="text-sm font-medium text-gray-500">Description</label>
//                 <p className="text-gray-700">{project.description}</p>
//               </div>
//             )}
//           </div>
          
//           <div className="flex justify-end pt-6">
//             <button
//               onClick={onClose}
//               className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
//             >
//               Fermer
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // Edit Project Modal
// const EditProjectModal = ({ project, onClose, onSave }) => {
//   const [formData, setFormData] = useState({
//     ...project,
//     budget: project.budget.toString()
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     onSave({
//       ...formData,
//       budget: parseInt(formData.budget)
//     });
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
//       >
//         <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
//           <div className="flex justify-between items-center">
//             <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
//               Modifier le projet
//             </h2>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
//             >
//               <FaTimes size={20} className="text-gray-500" />
//             </button>
//           </div>
//         </div>
        
//         <div className="p-6">
//           <form onSubmit={handleSubmit} className="space-y-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Nom du projet <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.name}
//                 onChange={(e) => setFormData({...formData, name: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Client <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.client}
//                 onChange={(e) => setFormData({...formData, client: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 placeholder="Nom du client"
//               />
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Budget (€) <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="number"
//                   required
//                   value={formData.budget}
//                   onChange={(e) => setFormData({...formData, budget: e.target.value})}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Département <span className="text-red-500">*</span>
//                 </label>
//                 <select 
//                   value={formData.department}
//                   onChange={(e) => setFormData({...formData, department: e.target.value})}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 >
//                   <option>Architecture & BIM</option>
//                   <option>BTP & Génie Civil</option>
//                   <option>Transport & Infrastructures</option>
//                   <option>Agro</option>
//                   <option>Digital & IT</option>
//                 </select>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Ingénieur responsable <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 required
//                 value={formData.engineer}
//                 onChange={(e) => setFormData({...formData, engineer: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//                 placeholder="Nom de l'ingénieur"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Avancement (%) <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="number"
//                 min="0"
//                 max="100"
//                 required
//                 value={formData.progress}
//                 onChange={(e) => setFormData({...formData, progress: parseInt(e.target.value)})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//               />
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Statut
//               </label>
//               <select 
//                 value={formData.status}
//                 onChange={(e) => setFormData({...formData, status: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//               >
//                 <option>En cours</option>
//                 <option>Terminé</option>
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Description
//               </label>
//               <textarea
//                 rows="4"
//                 value={formData.description}
//                 onChange={(e) => setFormData({...formData, description: e.target.value})}
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
//               ></textarea>
//             </div>
            
//             <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
//               <button
//                 type="button"
//                 onClick={onClose}
//                 className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
//               >
//                 Annuler
//               </button>
//               <button
//                 type="submit"
//                 className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
//               >
//                 Enregistrer
//               </button>
//             </div>
//           </form>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // Delete Confirm Modal
// const DeleteConfirmModal = ({ onConfirm, onCancel, itemType }) => {
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
//       <motion.div
//         initial={{ scale: 0.9, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         exit={{ scale: 0.9, opacity: 0 }}
//         className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
//       >
//         <div className="p-6">
//           <div className="flex items-center justify-center mb-4">
//             <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
//               <FaExclamationTriangle className="text-red-600 text-3xl" />
//             </div>
//           </div>
          
//           <h3 className="text-xl font-bold text-center text-gray-800 mb-2">
//             Confirmer la suppression
//           </h3>
          
//           <p className="text-center text-gray-600 mb-6">
//             Êtes-vous sûr de vouloir supprimer ce {itemType === 'document' ? 'document' : 'projet'} ? Cette action est irréversible.
//           </p>
          
//           <div className="flex gap-4">
//             <button
//               onClick={onCancel}
//               className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
//             >
//               Annuler
//             </button>
//             <button
//               onClick={onConfirm}
//               className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
//             >
//               Supprimer
//             </button>
//           </div>
//         </div>
//       </motion.div>
//     </div>
//   );
// };

// // Helper functions
// const getStatusColor = (status) => {
//   return status === 'Terminé' 
//     ? 'bg-green-100 text-green-700 border-green-200' 
//     : 'bg-yellow-100 text-yellow-700 border-yellow-200';
// };

// const getStatusIcon = (status) => {
//   return status === 'Terminé' 
//     ? <FaCheckCircle className="inline mr-1" size={12} />
//     : <FaClock className="inline mr-1" size={12} />;
// };

// export default Dashboard;




import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaProjectDiagram, FaUsers, FaFileInvoice, 
  FaChartLine, FaBell, FaSearch,
  FaPlus, FaEye, FaEdit, FaTrash,
  FaTimes, FaUpload, FaUserCircle,
  FaCheckCircle, FaClock, FaExclamationTriangle,
  FaFilePdf, FaFileExcel, FaFileWord, FaFileImage,
  FaDownload, FaFile, FaEuroSign,
  FaFolder
} from 'react-icons/fa';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

// Enregistrement des composants ChartJS
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddClient, setShowAddClient] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showViewModal, setShowViewModal] = useState(null);
  const [showEditModal, setShowEditModal] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  
  // États pour les documents
  const [documents, setDocuments] = useState([
    { id: 1, name: 'Contrat_Tour_Horizons.pdf', type: 'pdf', size: '2.5 MB', project: 'Tour Horizons', date: '2024-03-15', uploadedBy: 'Thomas Bernard' },
    { id: 2, name: 'Plan_Pont_Liberté.dwg', type: 'dwg', size: '15 MB', project: 'Pont de la Liberté', date: '2024-03-14', uploadedBy: 'Marie Dubois' },
    { id: 3, name: 'Budget_Ferme_AgriTech.xlsx', type: 'excel', size: '1.2 MB', project: 'Ferme AgriTech', date: '2024-03-13', uploadedBy: 'Claire Petit' },
    { id: 4, name: 'Rapport_Echangeur_Est.docx', type: 'word', size: '3.8 MB', project: 'Échangeur Est', date: '2024-03-12', uploadedBy: 'Pierre Moreau' },
    { id: 5, name: 'Photo_Ferme_Aquacole.jpg', type: 'image', size: '5.2 MB', project: 'Ferme Aquacole', date: '2024-03-11', uploadedBy: 'Sophie Martin' },
  ]);

  const [folders, setFolders] = useState([
    { id: 1, name: 'Contrats', count: 3, color: 'blue' },
    { id: 2, name: 'Plans techniques', count: 5, color: 'green' },
    { id: 3, name: 'Rapports', count: 2, color: 'purple' },
    { id: 4, name: 'Photos', count: 8, color: 'orange' },
  ]);

  const [selectedFolder, setSelectedFolder] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  // Données des graphiques
  const revenueData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Revenus 2024',
        data: [450000, 520000, 480000, 610000, 580000, 650000],
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      }
    ]
  };

  const financialDistribution = {
    labels: ['Architecture', 'BTP', 'Transport', 'Agro', 'Digital'],
    datasets: [
      {
        data: [85000000, 120000000, 45000000, 40000000, 35000000],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)'
        ]
      }
    ]
  };

  const projectDistribution = {
    labels: ['Architecture', 'BTP', 'Transport', 'Agro', 'Digital'],
    datasets: [
      {
        data: [8, 6, 4, 3, 5],
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(236, 72, 153, 0.8)'
        ]
      }
    ]
  };

  const performanceData = {
    labels: ['Architecture', 'BTP', 'Transport', 'Agro', 'Digital'],
    datasets: [
      {
        label: 'Performance (%)',
        data: [92, 88, 85, 90, 95],
        backgroundColor: 'rgba(59, 130, 246, 0.8)'
      }
    ]
  };

  // Données simulées avec état
  const [projects, setProjects] = useState([
    { id: 1, name: 'Tour Horizons', client: 'Groupe Horizon', budget: 85000000, progress: 75, status: 'En cours', department: 'Architecture', engineer: 'Thomas Bernard', description: 'Construction d\'une tour de 45 étages' },
    { id: 2, name: 'Pont de la Liberté', client: 'Métropole Lyon', budget: 120000000, progress: 45, status: 'En cours', department: 'BTP', engineer: 'Marie Dubois', description: 'Construction d\'un pont suspendu' },
    { id: 3, name: 'Échangeur Est', client: 'DIR Méditerranée', budget: 45000000, progress: 100, status: 'Terminé', department: 'Transport', engineer: 'Pierre Moreau', description: 'Réaménagement de l\'échangeur autoroutier' },
    { id: 4, name: 'Ferme AgriTech', client: 'Coopérative Normande', budget: 15000000, progress: 90, status: 'En cours', department: 'Agro', engineer: 'Claire Petit', description: 'Ferme verticale automatisée' },
    { id: 5, name: 'Ferme Aquacole', client: 'Océan SA', budget: 25000000, progress: 30, status: 'En cours', department: 'Agro', engineer: 'Sophie Martin', description: 'Ferme piscicole en mer' }
  ]);

  const [clients, setClients] = useState([
    { id: 1, name: 'Groupe Horizon', projects: 3, totalBudget: 125000000, lastContact: '2024-03-15', email: 'contact@groupehorizon.com', phone: '+33 1 23 45 67 89' },
    { id: 2, name: 'Métropole Lyon', projects: 2, totalBudget: 180000000, lastContact: '2024-03-14', email: 'marchespublics@grandlyon.com', phone: '+33 4 78 12 34 56' },
    { id: 3, name: 'DIR Méditerranée', projects: 1, totalBudget: 45000000, lastContact: '2024-03-10', email: 'contact@dir-mediterranee.fr', phone: '+33 4 91 23 45 67' }
  ]);

  const statsCards = [
    { label: 'Projets Actifs', value: projects.filter(p => p.status === 'En cours').length.toString(), change: '+12%', icon: <FaProjectDiagram size={24} />, color: 'blue' },
    { label: 'Clients', value: clients.length.toString(), change: '+8%', icon: <FaUsers size={24} />, color: 'green' },
    { label: 'Chiffre d\'affaires', value: '2.4M€', change: '+15%', icon: <FaFileInvoice size={24} />, color: 'purple' },
    { label: 'Performance', value: '94%', change: '+5%', icon: <FaChartLine size={24} />, color: 'orange' }
  ];

  const tabs = [
    { id: 'overview', label: 'Vue d\'ensemble' },
    { id: 'projects', label: 'Projets' },
    { id: 'clients', label: 'Clients' },
    { id: 'financial', label: 'Finances' },
    { id: 'documents', label: 'Documents' }
  ];

  // Fonctions utilitaires
  const formatBudget = (budget) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(budget);
  };

  const getStatusColor = (status) => {
    return status === 'Terminé' 
      ? 'bg-green-100 text-green-700 border-green-200' 
      : 'bg-yellow-100 text-yellow-700 border-yellow-200';
  };

  const getStatusIcon = (status) => {
    return status === 'Terminé' 
      ? <FaCheckCircle className="inline mr-1" size={12} />
      : <FaClock className="inline mr-1" size={12} />;
  };

  const getFileIcon = (type) => {
    switch(type) {
      case 'pdf': return <FaFilePdf className="text-red-500" size={20} />;
      case 'excel': return <FaFileExcel className="text-green-600" size={20} />;
      case 'word': return <FaFileWord className="text-blue-600" size={20} />;
      case 'image': return <FaFileImage className="text-purple-500" size={20} />;
      case 'dwg': return <FaFile className="text-orange-500" size={20} />;
      default: return <FaFile className="text-gray-500" size={20} />;
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  // Actions CRUD pour les projets
  const handleViewProject = (project) => {
    setShowViewModal(project);
  };

  const handleEditProject = (project) => {
    setShowEditModal(project);
  };

  const handleDeleteProject = (projectId) => {
    setShowDeleteConfirm({ type: 'project', id: projectId });
  };

  const confirmDeleteProject = () => {
    setProjects(projects.filter(p => p.id !== showDeleteConfirm.id));
    setShowDeleteConfirm(null);
    showNotification('Projet supprimé avec succès', 'success');
  };

  const handleSaveEdit = (editedProject) => {
    setProjects(projects.map(p => 
      p.id === editedProject.id ? editedProject : p
    ));
    setShowEditModal(null);
    showNotification('Projet modifié avec succès', 'success');
  };

  const handleAddProject = (newProject) => {
    const project = {
      id: projects.length + 1,
      ...newProject,
      progress: 0,
      status: 'En cours'
    };
    setProjects([...projects, project]);
    setShowAddProject(false);
    showNotification('Projet créé avec succès', 'success');
  };

  // Actions CRUD pour les clients
  const handleViewClient = (client) => {
    setShowViewModal(client);
  };

  const handleAddClient = (newClient) => {
    const client = {
      id: clients.length + 1,
      ...newClient,
      projects: 0,
      totalBudget: 0
    };
    setClients([...clients, client]);
    setShowAddClient(false);
    showNotification('Client ajouté avec succès', 'success');
  };

  // Actions pour les documents
  const handleDownloadDocument = (doc) => {
    showNotification(`Téléchargement de ${doc.name}...`, 'success');
    const link = document.createElement('a');
    link.href = '#';
    link.download = doc.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteDocument = (docId) => {
    setShowDeleteConfirm({ type: 'document', id: docId });
  };

  const confirmDeleteDocument = () => {
    setDocuments(documents.filter(d => d.id !== showDeleteConfirm.id));
    setShowDeleteConfirm(null);
    showNotification('Document supprimé avec succès', 'success');
  };

  const handleUploadFiles = (files) => {
    const newDocuments = Array.from(files).map((file, index) => ({
      id: documents.length + index + 1,
      name: file.name,
      type: file.name.split('.').pop(),
      size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      project: 'Non assigné',
      date: new Date().toISOString().split('T')[0],
      uploadedBy: 'Archi Abula'
    }));
    
    setDocuments([...documents, ...newDocuments]);
    showNotification(`${files.length} fichier(s) uploadé(s) avec succès`, 'success');
    setShowUploadModal(false);
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleUploadFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleUploadFiles(e.target.files);
    }
  };

  const handleCreateFolder = (folderName) => {
    const newFolder = {
      id: folders.length + 1,
      name: folderName,
      count: 0,
      color: ['blue', 'green', 'purple', 'orange', 'red'][Math.floor(Math.random() * 5)]
    };
    setFolders([...folders, newFolder]);
    setShowNewFolderModal(false);
    showNotification('Dossier créé avec succès', 'success');
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.engineer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.project.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedFolder) {
      const folderFilters = {
        'Contrats': doc.name.includes('Contrat'),
        'Plans techniques': doc.type === 'dwg',
        'Rapports': doc.type === 'pdf' && doc.name.includes('Rapport'),
        'Photos': doc.type === 'image'
      };
      return matchesSearch && folderFilters[selectedFolder.name];
    }
    return matchesSearch;
  });

  const totalBudget = projects.reduce((acc, p) => acc + p.budget, 0);
  const completedProjects = projects.filter(p => p.status === 'Terminé').length;
  const averageProgress = Math.round(projects.reduce((acc, p) => acc + p.progress, 0) / projects.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Notification */}
      <AnimatePresence>
        {notification.show && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className={`fixed top-20 right-4 z-50 px-6 py-3 rounded-lg shadow-lg ${
              notification.type === 'success' ? 'bg-green-500' : 'bg-red-500'
            } text-white`}
          >
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Tableau de Bord
              </h1>
              <p className="text-sm text-gray-600">Bienvenue dans votre espace de gestion</p>
            </div>
            
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:flex-none md:w-64">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                />
              </div>

              <button className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-300">
                <FaBell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
              </button>

              <div className="flex items-center gap-3 bg-white p-2 rounded-xl shadow-sm">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                  <FaUserCircle className="text-white text-2xl" />
                </div>
                <div className="hidden lg:block">
                  <p className="font-semibold text-gray-800">Archi Abula</p>
                  <p className="text-xs text-gray-500">Administrateur</p>
                </div>
              </div>

              <button
                onClick={() => navigate('/admindashboard')}
                className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>Admin</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 pt-32">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                if (tab.id !== 'documents') {
                  setSelectedFolder(null);
                }
              }}
              className={`px-6 py-2.5 rounded-xl whitespace-nowrap font-medium transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-white text-gray-600 hover:bg-gray-50 hover:shadow-md'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statsCards.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-3 bg-${stat.color}-50 rounded-xl text-${stat.color}-600 group-hover:scale-110 transition-transform duration-300`}>
                        {stat.icon}
                      </div>
                      <span className={`text-sm font-semibold text-${stat.color}-600 bg-${stat.color}-50 px-3 py-1 rounded-full`}>
                        {stat.change}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</h3>
                    <p className="text-gray-500">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-6"
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Évolution des revenus</h3>
                  <Line data={revenueData} options={{ 
                    responsive: true,
                    plugins: {
                      legend: {
                        display: false
                      }
                    }
                  }} />
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Répartition par secteur</h3>
                  <Doughnut data={projectDistribution} options={{ 
                    responsive: true,
                    plugins: {
                      legend: {
                        position: 'bottom'
                      }
                    }
                  }} />
                </motion.div>
              </div>

              {/* Performance par département */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.6 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="text-lg font-bold text-gray-800 mb-4">Performance par département</h3>
                <Bar data={performanceData} options={{ 
                  responsive: true,
                  plugins: {
                    legend: {
                      display: false
                    }
                  }
                }} />
              </motion.div>

              {/* Projets récents */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.7 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Projets récents</h3>
                  <button 
                    onClick={() => setActiveTab('projects')}
                    className="text-blue-600 hover:text-blue-700 text-sm font-semibold hover:underline"
                  >
                    Voir tout
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Projet</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Client</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Budget</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Avancement</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {projects.slice(0, 3).map(project => (
                        <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                          <td className="py-3 px-4 font-medium">{project.name}</td>
                          <td className="py-3 px-4 text-gray-600">{project.client}</td>
                          <td className="py-3 px-4 text-gray-600">{formatBudget(project.budget)}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-24 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2 transition-all duration-300" 
                                  style={{ width: `${project.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-600">{project.progress}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center ${getStatusColor(project.status)}`}>
                              {getStatusIcon(project.status)}
                              {project.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleViewProject(project)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                                title="Voir"
                              >
                                <FaEye size={16} />
                              </button>
                              <button 
                                onClick={() => handleEditProject(project)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                                title="Modifier"
                              >
                                <FaEdit size={16} />
                              </button>
                              <button 
                                onClick={() => handleDeleteProject(project.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                                title="Supprimer"
                              >
                                <FaTrash size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* Projects Tab */}
          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Gestion des projets</h3>
                  <button 
                    onClick={() => setShowAddProject(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <FaPlus size={16} />
                    <span>Nouveau projet</span>
                  </button>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200">
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">ID</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Nom du projet</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Client</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Département</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Ingénieur</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Budget</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Avancement</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Statut</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProjects.map(project => (
                        <tr key={project.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                          <td className="py-3 px-4 text-gray-600">#{project.id}</td>
                          <td className="py-3 px-4 font-medium">{project.name}</td>
                          <td className="py-3 px-4 text-gray-600">{project.client}</td>
                          <td className="py-3 px-4 text-gray-600">{project.department}</td>
                          <td className="py-3 px-4 text-gray-600">{project.engineer}</td>
                          <td className="py-3 px-4 text-gray-600">{formatBudget(project.budget)}</td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <div className="w-20 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2" 
                                  style={{ width: `${project.progress}%` }}
                                ></div>
                              </div>
                              <span className="text-sm text-gray-600">{project.progress}%</span>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold border flex items-center w-fit ${getStatusColor(project.status)}`}>
                              {getStatusIcon(project.status)}
                              {project.status}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <button 
                                onClick={() => handleViewProject(project)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                                title="Voir"
                              >
                                <FaEye size={16} />
                              </button>
                              <button 
                                onClick={() => handleEditProject(project)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                                title="Modifier"
                              >
                                <FaEdit size={16} />
                              </button>
                              <button 
                                onClick={() => handleDeleteProject(project.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                                title="Supprimer"
                              >
                                <FaTrash size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* Clients Tab */}
          {activeTab === 'clients' && (
            <motion.div
              key="clients"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <h3 className="text-lg font-bold text-gray-800">Gestion des clients</h3>
                  <button 
                    onClick={() => setShowAddClient(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <FaPlus size={16} />
                    <span>Nouveau client</span>
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clients.map(client => (
                    <motion.div
                      key={client.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="group border border-gray-200 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
                    >
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                          {client.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                            {client.name}
                          </h4>
                          <p className="text-sm text-gray-500">ID: #{client.id}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-gray-600">
                          <span className="font-semibold">Projets:</span> {client.projects}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-semibold">Budget total:</span> {formatBudget(client.totalBudget)}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-semibold">Dernier contact:</span> {new Date(client.lastContact).toLocaleDateString('fr-FR')}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-semibold">Email:</span> {client.email}
                        </p>
                        <p className="text-gray-600">
                          <span className="font-semibold">Téléphone:</span> {client.phone}
                        </p>
                      </div>
                      
                      <button 
                        onClick={() => handleViewClient(client)}
                        className="w-full px-4 py-2 text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 transition-all duration-300 font-medium"
                      >
                        Voir les détails
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Financial Tab */}
          {activeTab === 'financial' && (
            <motion.div
              key="financial"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl">
                      <FaEuroSign className="text-blue-600 text-2xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Budget total</p>
                      <p className="text-2xl font-bold text-gray-800">{formatBudget(totalBudget)}</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-100 rounded-xl">
                      <FaCheckCircle className="text-green-600 text-2xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Projets terminés</p>
                      <p className="text-2xl font-bold text-gray-800">{completedProjects}</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-100 rounded-xl">
                      <FaChartLine className="text-purple-600 text-2xl" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Avancement moyen</p>
                      <p className="text-2xl font-bold text-gray-800">{averageProgress}%</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Répartition du budget par secteur</h3>
                  <Doughnut 
                    data={financialDistribution} 
                    options={{ 
                      responsive: true,
                      plugins: {
                        legend: {
                          position: 'bottom'
                        },
                        tooltip: {
                          callbacks: {
                            label: (context) => {
                              const value = context.raw;
                              return `${context.label}: ${formatBudget(value)}`;
                            }
                          }
                        }
                      }
                    }} 
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >
                  <h3 className="text-lg font-bold text-gray-800 mb-4">Détail des budgets par projet</h3>
                  <div className="space-y-4 max-h-96 overflow-y-auto">
                    {projects.map(project => (
                      <div key={project.id} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                        <div>
                          <p className="font-medium">{project.name}</p>
                          <p className="text-sm text-gray-500">{project.client}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-blue-600">{formatBudget(project.budget)}</p>
                          <p className="text-sm text-gray-500">{project.progress}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <motion.div
              key="documents"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Gestion des documents</h3>
                    {selectedFolder && (
                      <p className="text-sm text-gray-500 mt-1">
                        Dossier : <span className="font-medium text-blue-600">{selectedFolder.name}</span>
                        <button 
                          onClick={() => setSelectedFolder(null)}
                          className="ml-2 text-xs text-gray-400 hover:text-gray-600"
                        >
                          (Retour)
                        </button>
                      </p>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setShowUploadModal(true)}
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-300"
                    >
                      <FaUpload size={16} />
                      <span>Uploader</span>
                    </button>
                    <button 
                      onClick={() => setShowNewFolderModal(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <FaPlus size={16} />
                      <span>Nouveau dossier</span>
                    </button>
                  </div>
                </div>

                {!selectedFolder && (
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-gray-600 mb-4">Dossiers</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {folders.map(folder => (
                        <motion.div
                          key={folder.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedFolder(folder)}
                          className="cursor-pointer bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all duration-300"
                        >
                          <div className={`w-12 h-12 bg-${folder.color}-100 rounded-xl flex items-center justify-center mb-3`}>
                            <FaFolder className={`text-${folder.color}-600 text-2xl`} />
                          </div>
                          <h5 className="font-semibold text-gray-800">{folder.name}</h5>
                          <p className="text-xs text-gray-500">{folder.count} documents</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {!selectedFolder && (
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold text-gray-600 mb-4">Upload rapide</h4>
                    <div 
                      className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                        dragActive 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-300 hover:border-blue-500 bg-gray-50'
                      }`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        className="hidden"
                        onChange={handleFileSelect}
                      />
                      <FaUpload className={`mx-auto text-4xl mb-4 transition-colors duration-300 ${
                        dragActive ? 'text-blue-500' : 'text-gray-400'
                      }`} />
                      <p className="text-gray-600 text-lg mb-2">
                        {dragActive ? 'Déposez vos fichiers ici' : 'Glissez vos fichiers ici'}
                      </p>
                      <p className="text-gray-500 mb-4">
                        ou cliquez pour parcourir
                      </p>
                      <button 
                        type="button"
                        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg transition-all duration-300"
                      >
                        Parcourir
                      </button>
                      <p className="text-xs text-gray-400 mt-4">
                        Formats supportés: PDF, DWG, DOCX, XLSX, JPG, PNG (Max: 50MB)
                      </p>
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-semibold text-gray-600 mb-4">
                    {selectedFolder ? `Documents dans "${selectedFolder.name}"` : 'Tous les documents'}
                  </h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Nom du fichier</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Projet</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Taille</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Date d'ajout</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Uploadé par</th>
                          <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredDocuments.map(doc => (
                          <tr key={doc.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                {getFileIcon(doc.type)}
                                <span className="font-medium">{doc.name}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-gray-600">{doc.project}</td>
                            <td className="py-3 px-4 text-gray-600">{doc.size}</td>
                            <td className="py-3 px-4 text-gray-600">{new Date(doc.date).toLocaleDateString('fr-FR')}</td>
                            <td className="py-3 px-4 text-gray-600">{doc.uploadedBy}</td>
                            <td className="py-3 px-4">
                              <div className="flex gap-2">
                                <button 
                                  onClick={() => handleDownloadDocument(doc)}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                                  title="Télécharger"
                                >
                                  <FaDownload size={16} />
                                </button>
                                <button 
                                  onClick={() => handleDeleteDocument(doc.id)}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                                  title="Supprimer"
                                >
                                  <FaTrash size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {filteredDocuments.length === 0 && (
                    <div className="text-center py-12">
                      <FaFile className="mx-auto text-gray-300 text-5xl mb-4" />
                      <p className="text-gray-500">Aucun document trouvé</p>
                      {selectedFolder && (
                        <button 
                          onClick={() => setShowUploadModal(true)}
                          className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Uploader des documents
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals */}
      <AnimatePresence>
        {showUploadModal && (
          <UploadModal 
            onClose={() => setShowUploadModal(false)}
            onUpload={handleUploadFiles}
            projects={projects}
          />
        )}

        {showNewFolderModal && (
          <NewFolderModal 
            onClose={() => setShowNewFolderModal(false)}
            onCreate={handleCreateFolder}
          />
        )}

        {showAddProject && (
          <AddProjectModal 
            onClose={() => setShowAddProject(false)}
            onSave={handleAddProject}
          />
        )}

        {showAddClient && (
          <AddClientModal 
            onClose={() => setShowAddClient(false)}
            onSave={handleAddClient}
          />
        )}

        {showViewModal && (
          <ViewProjectModal 
            project={showViewModal}
            onClose={() => setShowViewModal(null)}
          />
        )}

        {showEditModal && (
          <EditProjectModal 
            project={showEditModal}
            onClose={() => setShowEditModal(null)}
            onSave={handleSaveEdit}
          />
        )}

        {showDeleteConfirm && (
          <DeleteConfirmModal 
            onConfirm={showDeleteConfirm.type === 'document' ? confirmDeleteDocument : confirmDeleteProject}
            onCancel={() => setShowDeleteConfirm(null)}
            itemType={showDeleteConfirm.type}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Upload Modal
const UploadModal = ({ onClose, onUpload, projects }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [selectedProject, setSelectedProject] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    setSelectedFiles(Array.from(e.target.files));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setSelectedFiles(Array.from(e.dataTransfer.files));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleUpload = () => {
    if (selectedFiles.length > 0) {
      onUpload(selectedFiles);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Uploader des fichiers
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FaTimes size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-6">
            <div 
              className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-blue-500 transition-colors duration-300 bg-gray-50 cursor-pointer"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                className="hidden"
                onChange={handleFileSelect}
              />
              <FaUpload className="mx-auto text-gray-400 text-4xl mb-4" />
              <p className="text-gray-600 text-lg mb-2">
                Cliquez pour sélectionner ou glissez vos fichiers
              </p>
              <p className="text-xs text-gray-400">
                Formats supportés: PDF, DWG, DOCX, XLSX, JPG, PNG
              </p>
            </div>

            {selectedFiles.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Fichiers sélectionnés ({selectedFiles.length})</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FaFile className="text-gray-400" />
                        <span className="text-sm">{file.name}</span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {(file.size / 1024).toFixed(1)} KB
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Associer au projet
              </label>
              <select 
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              >
                <option value="">Sélectionner un projet</option>
                {projects.map(project => (
                  <option key={project.id} value={project.id}>{project.name}</option>
                ))}
              </select>
            </div>

            <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleUpload}
                disabled={selectedFiles.length === 0}
                className={`px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 ${
                  selectedFiles.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                Uploader
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// New Folder Modal
const NewFolderModal = ({ onClose, onCreate }) => {
  const [folderName, setFolderName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (folderName.trim()) {
      onCreate(folderName);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Nouveau dossier
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FaTimes size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du dossier <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                placeholder="Ex: Documents administratifs"
                autoFocus
              />
            </div>
            
            <div className="flex justify-end gap-4">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Créer
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

// Add Project Modal
const AddProjectModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    client: '',
    budget: '',
    department: 'Architecture & BIM',
    engineer: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      budget: parseInt(formData.budget)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Nouveau projet
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FaTimes size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du projet <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                placeholder="Ex: Tour Horizons"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.client}
                onChange={(e) => setFormData({...formData, client: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                placeholder="Nom du client"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget (€) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                  placeholder="0"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Département <span className="text-red-500">*</span>
                </label>
                <select 
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                >
                  <option>Architecture & BIM</option>
                  <option>BTP & Génie Civil</option>
                  <option>Transport & Infrastructures</option>
                  <option>Agro</option>
                  <option>Digital & IT</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ingénieur responsable <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.engineer}
                onChange={(e) => setFormData({...formData, engineer: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                placeholder="Nom de l'ingénieur"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows="4"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-300"
                placeholder="Description du projet..."
              ></textarea>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-300"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Créer le projet
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

// Add Client Modal
const AddClientModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    lastContact: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Nouveau client
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FaTimes size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du client <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                placeholder="Ex: Entreprise SAS"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                placeholder="contact@entreprise.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                placeholder="+33 1 23 45 67 89"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dernier contact
              </label>
              <input
                type="date"
                value={formData.lastContact}
                onChange={(e) => setFormData({...formData, lastContact: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              />
            </div>
            
            <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
              >
                Ajouter
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

// View Project Modal
const ViewProjectModal = ({ project, onClose }) => {
  // Helper functions for the modal
  const getStatusColor = (status) => {
    return status === 'Terminé' 
      ? 'bg-green-100 text-green-700 border-green-200' 
      : 'bg-yellow-100 text-yellow-700 border-yellow-200';
  };

  const getStatusIcon = (status) => {
    return status === 'Terminé' 
      ? <FaCheckCircle className="inline mr-1" size={12} />
      : <FaClock className="inline mr-1" size={12} />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Détails du projet
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FaTimes size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-500">Nom du projet</label>
              <p className="text-lg font-semibold">{project.name}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">Client</label>
              <p className="text-lg">{project.client}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">Département</label>
              <p className="text-lg">{project.department}</p>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-500">Ingénieur responsable</label>
              <p className="text-lg">{project.engineer}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">Budget</label>
              <p className="text-lg">{new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(project.budget)}</p>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">Avancement</label>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium">{project.progress}%</span>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-500">Statut</label>
              <p className="text-lg">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold border inline-flex items-center ${getStatusColor(project.status)}`}>
                  {getStatusIcon(project.status)}
                  {project.status}
                </span>
              </p>
            </div>
            
            {project.description && (
              <div>
                <label className="text-sm font-medium text-gray-500">Description</label>
                <p className="text-gray-700">{project.description}</p>
              </div>
            )}
          </div>
          
          <div className="flex justify-end pt-6">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
            >
              Fermer
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

// Edit Project Modal
const EditProjectModal = ({ project, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    ...project,
    budget: project.budget.toString()
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      budget: parseInt(formData.budget)
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modifier le projet
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
            >
              <FaTimes size={20} className="text-gray-500" />
            </button>
          </div>
        </div>
        
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nom du projet <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Client <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.client}
                onChange={(e) => setFormData({...formData, client: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                placeholder="Nom du client"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget (€) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Département <span className="text-red-500">*</span>
                </label>
                <select 
                  value={formData.department}
                  onChange={(e) => setFormData({...formData, department: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                >
                  <option>Architecture & BIM</option>
                  <option>BTP & Génie Civil</option>
                  <option>Transport & Infrastructures</option>
                  <option>Agro</option>
                  <option>Digital & IT</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ingénieur responsable <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.engineer}
                onChange={(e) => setFormData({...formData, engineer: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
                placeholder="Nom de l'ingénieur"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Avancement (%) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                max="100"
                required
                value={formData.progress}
                onChange={(e) => setFormData({...formData, progress: parseInt(e.target.value)})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Statut
              </label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              >
                <option>En cours</option>
                <option>Terminé</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                rows="4"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
              ></textarea>
            </div>
            
            <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

// Delete Confirm Modal
const DeleteConfirmModal = ({ onConfirm, onCancel, itemType }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl"
      >
        <div className="p-6">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              <FaExclamationTriangle className="text-red-600 text-3xl" />
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-center text-gray-800 mb-2">
            Confirmer la suppression
          </h3>
          
          <p className="text-center text-gray-600 mb-6">
            Êtes-vous sûr de vouloir supprimer ce {itemType === 'document' ? 'document' : 'projet'} ? Cette action est irréversible.
          </p>
          
          <div className="flex gap-4">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              Annuler
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
            >
              Supprimer
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;