import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Layers, FolderKanban, Users, Mail, FileText,
  LogOut, Plus, Edit2, Trash2, X, Check, Search, ChevronDown,
  TrendingUp, MessageSquare, Briefcase, UserCheck, Bell, Settings,
  Globe, Shield, Cloud, Code, Save, AlertCircle, Loader2, RefreshCw,
  Eye, EyeOff
} from 'lucide-react';

// Context
import { useAdmin } from '../../context/AdminContext';
import { useI18n } from '../../context/i18n';

// ✅ HOOKS SUPABASE (pas de données statiques !)
import { 
  useServicesAdmin, 
  useCreateService, 
  useUpdateService, 
  useDeleteService 
} from '../../hooks/useServices';

import { 
  useProjectsAdmin, 
  useCreateProject, 
  useUpdateProject, 
  useDeleteProject 
} from '../../hooks/useProjects';

import { 
  useTeamAdmin, 
  useCreateMember, 
  useUpdateMember, 
  useDeleteMember 
} from '../../hooks/useTeam';

import { 
  useMessages, 
  useUnreadCount, 
  useMarkAsRead, 
  useDeleteMessage 
} from '../../hooks/useMessages';

// ❌ SUPPRIMER CET IMPORT - C'est lui le problème !
// import { services, projects, teamMembers } from '../../data';

// Types
type Tab = 'dashboard' | 'services' | 'projects' | 'team' | 'messages' | 'quotes';

interface ModalState {
  isOpen: boolean;
  mode: 'add' | 'edit' | 'delete' | 'view';
  type: 'service' | 'project' | 'member' | 'message' | null;
  data: any;
}

// Icon mapping
const iconMap: Record<string, any> = { Globe, Shield, Cloud, Code };

// ==================== COMPOSANT PRINCIPAL ====================
const DashboardPage: React.FC = () => {
  const { t, lang } = useI18n();
  const { logout, user } = useAdmin();
  const navigate = useNavigate();

  // ==================== DONNÉES SUPABASE ====================
  // ✅ Services depuis Supabase
  const { 
    data: services = [], 
    isLoading: loadingServices, 
    refetch: refetchServices,
    error: servicesError 
  } = useServicesAdmin();

  // ✅ Projects depuis Supabase
  const { 
    data: projects = [], 
    isLoading: loadingProjects, 
    refetch: refetchProjects,
    error: projectsError 
  } = useProjectsAdmin();

  // ✅ Team depuis Supabase
  const { 
    data: teamMembers = [], 
    isLoading: loadingTeam, 
    refetch: refetchTeam,
    error: teamError 
  } = useTeamAdmin();

  // ✅ Messages depuis Supabase
  const { 
    data: allMessages = [], 
    isLoading: loadingMessages, 
    refetch: refetchMessages,
    error: messagesError 
  } = useMessages();

  // ✅ Compteur non lus
  const { data: unreadCount = 0 } = useUnreadCount();

  // Mutations
  const createService = useCreateService();
  const updateService = useUpdateService();
  const deleteService = useDeleteService();

  const createProject = useCreateProject();
  const updateProject = useUpdateProject();
  const deleteProject = useDeleteProject();

  const createMember = useCreateMember();
  const updateMember = useUpdateMember();
  const deleteMember = useDeleteMember();

  const markAsRead = useMarkAsRead();
  const deleteMessage = useDeleteMessage();

  // États UI
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    mode: 'add',
    type: null,
    data: null,
  });

  // ==================== DEBUG ====================
  // Affiche dans la console pour vérifier
  React.useEffect(() => {
    console.log('📊 Dashboard Data:');
    console.log('Services:', services);
    console.log('Projects:', projects);
    console.log('Team:', teamMembers);
    console.log('Messages:', allMessages);
  }, [services, projects, teamMembers, allMessages]);

  // ==================== FILTRAGE ====================
  const filteredServices = useMemo(() => {
    if (!searchQuery || !services) return services;
    const query = searchQuery.toLowerCase();
    return services.filter((s: any) =>
      s.title_fr?.toLowerCase().includes(query) ||
      s.title_en?.toLowerCase().includes(query)
    );
  }, [services, searchQuery]);

  const filteredProjects = useMemo(() => {
    if (!searchQuery || !projects) return projects;
    const query = searchQuery.toLowerCase();
    return projects.filter((p: any) =>
      p.title_fr?.toLowerCase().includes(query) ||
      p.title_en?.toLowerCase().includes(query) ||
      p.client?.toLowerCase().includes(query)
    );
  }, [projects, searchQuery]);

  const filteredTeam = useMemo(() => {
    if (!searchQuery || !teamMembers) return teamMembers;
    const query = searchQuery.toLowerCase();
    return teamMembers.filter((m: any) =>
      m.name?.toLowerCase().includes(query) ||
      m.role_fr?.toLowerCase().includes(query)
    );
  }, [teamMembers, searchQuery]);

  const filteredMessages = useMemo(() => {
    if (!searchQuery || !allMessages) return allMessages;
    const query = searchQuery.toLowerCase();
    return allMessages.filter((m: any) =>
      m.name?.toLowerCase().includes(query) ||
      m.subject?.toLowerCase().includes(query) ||
      m.company?.toLowerCase().includes(query)
    );
  }, [allMessages, searchQuery]);

  const contactMessages = filteredMessages.filter((m: any) => m.type === 'contact');
  const quoteMessages = filteredMessages.filter((m: any) => m.type === 'quote');

  // ==================== NOTIFICATIONS ====================
  const showNotif = (message: string, type: 'success' | 'error' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // ==================== HANDLERS ====================
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const openModal = (mode: ModalState['mode'], type: ModalState['type'], data: any = null) => {
    if (mode === 'add') {
      const emptyData = type === 'service'
        ? { title_fr: '', title_en: '', description_fr: '', description_en: '', icon: 'Globe', color: 'blue', is_active: true }
        : type === 'project'
        ? { title_fr: '', title_en: '', description_fr: '', description_en: '', client: '', category_fr: '', category_en: '', image: '', technologies: [], year: new Date().getFullYear(), featured: false, is_active: true }
        : type === 'member'
        ? { name: '', role_fr: '', role_en: '', bio_fr: '', bio_en: '', avatar: '', email: '', linkedin: '', skills: [], is_active: true }
        : null;
      setModal({ isOpen: true, mode, type, data: emptyData });
    } else {
      setModal({ isOpen: true, mode, type, data });
    }
  };

  const closeModal = () => {
    setModal({ isOpen: false, mode: 'add', type: null, data: null });
  };

  // ==================== CRUD HANDLERS ====================
  const handleSave = async () => {
    try {
      const { mode, type, data } = modal;

      if (type === 'service') {
        if (mode === 'add') {
          await createService.mutateAsync({
            titleFr: data.title_fr,
            titleEn: data.title_en,
            descriptionFr: data.description_fr,
            descriptionEn: data.description_en,
            icon: data.icon,
            color: data.color,
          });
          showNotif(lang === 'fr' ? 'Service créé !' : 'Service created!');
        } else if (mode === 'edit') {
          await updateService.mutateAsync({
            id: data.id,
            titleFr: data.title_fr,
            titleEn: data.title_en,
            descriptionFr: data.description_fr,
            descriptionEn: data.description_en,
            icon: data.icon,
            color: data.color,
            isActive: data.is_active,
          });
          showNotif(lang === 'fr' ? 'Service modifié !' : 'Service updated!');
        }
      } else if (type === 'project') {
        if (mode === 'add') {
          await createProject.mutateAsync({
            titleFr: data.title_fr,
            titleEn: data.title_en,
            descriptionFr: data.description_fr,
            descriptionEn: data.description_en,
            client: data.client,
            categoryFr: data.category_fr,
            categoryEn: data.category_en,
            image: data.image,
            technologies: data.technologies || [],
            year: data.year,
            featured: data.featured,
          });
          showNotif(lang === 'fr' ? 'Projet créé !' : 'Project created!');
        } else if (mode === 'edit') {
          await updateProject.mutateAsync({
            id: data.id,
            titleFr: data.title_fr,
            titleEn: data.title_en,
            descriptionFr: data.description_fr,
            descriptionEn: data.description_en,
            client: data.client,
            categoryFr: data.category_fr,
            categoryEn: data.category_en,
            image: data.image,
            technologies: data.technologies || [],
            year: data.year,
            featured: data.featured,
            isActive: data.is_active,
          });
          showNotif(lang === 'fr' ? 'Projet modifié !' : 'Project updated!');
        }
      } else if (type === 'member') {
        if (mode === 'add') {
          await createMember.mutateAsync({
            name: data.name,
            roleFr: data.role_fr,
            roleEn: data.role_en,
            bioFr: data.bio_fr,
            bioEn: data.bio_en,
            avatar: data.avatar,
            email: data.email,
            linkedin: data.linkedin,
            skills: data.skills || [],
          });
          showNotif(lang === 'fr' ? 'Membre ajouté !' : 'Member added!');
        } else if (mode === 'edit') {
          await updateMember.mutateAsync({
            id: data.id,
            name: data.name,
            roleFr: data.role_fr,
            roleEn: data.role_en,
            bioFr: data.bio_fr,
            bioEn: data.bio_en,
            avatar: data.avatar,
            email: data.email,
            linkedin: data.linkedin,
            skills: data.skills || [],
            isActive: data.is_active,
          });
          showNotif(lang === 'fr' ? 'Membre modifié !' : 'Member updated!');
        }
      }

      closeModal();
    } catch (error) {
      console.error('Save error:', error);
      showNotif(lang === 'fr' ? 'Erreur lors de la sauvegarde' : 'Error saving', 'error');
    }
  };

  const handleDelete = async () => {
    try {
      const { type, data } = modal;

      if (type === 'service') {
        await deleteService.mutateAsync(data.id);
        showNotif(lang === 'fr' ? 'Service supprimé !' : 'Service deleted!');
      } else if (type === 'project') {
        await deleteProject.mutateAsync(data.id);
        showNotif(lang === 'fr' ? 'Projet supprimé !' : 'Project deleted!');
      } else if (type === 'member') {
        await deleteMember.mutateAsync(data.id);
        showNotif(lang === 'fr' ? 'Membre supprimé !' : 'Member deleted!');
      } else if (type === 'message') {
        await deleteMessage.mutateAsync(data.id);
        showNotif(lang === 'fr' ? 'Message supprimé !' : 'Message deleted!');
      }

      closeModal();
    } catch (error) {
      console.error('Delete error:', error);
      showNotif(lang === 'fr' ? 'Erreur lors de la suppression' : 'Error deleting', 'error');
    }
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      await markAsRead.mutateAsync(id);
      showNotif(lang === 'fr' ? 'Marqué comme lu' : 'Marked as read');
    } catch (error) {
      showNotif(lang === 'fr' ? 'Erreur' : 'Error', 'error');
    }
  };

  const handleDeleteMessage = async (id: number) => {
    try {
      await deleteMessage.mutateAsync(id);
      showNotif(lang === 'fr' ? 'Message supprimé' : 'Message deleted');
    } catch (error) {
      showNotif(lang === 'fr' ? 'Erreur' : 'Error', 'error');
    }
  };

  // ==================== STATS ====================
  const stats = [
    { 
      icon: MessageSquare, 
      value: allMessages.length, 
      label: lang === 'fr' ? 'Messages' : 'Messages', 
      color: 'bg-blue-500', 
      change: `${unreadCount} ${lang === 'fr' ? 'non lus' : 'unread'}` 
    },
    { 
      icon: FileText, 
      value: quoteMessages.length, 
      label: lang === 'fr' ? 'Devis' : 'Quotes', 
      color: 'bg-green-500', 
      change: `${quoteMessages.filter((m: any) => !m.read).length} ${lang === 'fr' ? 'nouveaux' : 'new'}` 
    },
    { 
      icon: Briefcase, 
      value: projects.length, 
      label: lang === 'fr' ? 'Projets' : 'Projects', 
      color: 'bg-orange-500', 
      change: `${projects.filter((p: any) => p.featured).length} ${lang === 'fr' ? 'vedettes' : 'featured'}` 
    },
    { 
      icon: UserCheck, 
      value: teamMembers.length, 
      label: lang === 'fr' ? 'Équipe' : 'Team', 
      color: 'bg-purple-500', 
      change: `${teamMembers.filter((m: any) => m.is_active).length} ${lang === 'fr' ? 'actifs' : 'active'}` 
    },
  ];

  // ==================== SIDEBAR ====================
  const sidebarItems = [
    { id: 'dashboard' as Tab, icon: LayoutDashboard, label: lang === 'fr' ? 'Tableau de bord' : 'Dashboard' },
    { id: 'services' as Tab, icon: Layers, label: 'Services', count: services.length },
    { id: 'projects' as Tab, icon: FolderKanban, label: lang === 'fr' ? 'Projets' : 'Projects', count: projects.length },
    { id: 'team' as Tab, icon: Users, label: lang === 'fr' ? 'Équipe' : 'Team', count: teamMembers.length },
    { id: 'messages' as Tab, icon: Mail, label: 'Messages', count: contactMessages.length },
    { id: 'quotes' as Tab, icon: FileText, label: lang === 'fr' ? 'Devis' : 'Quotes', count: quoteMessages.length },
  ];

  // ==================== LOADING STATE ====================
  const isLoading = loadingServices || loadingProjects || loadingTeam || loadingMessages;
  const hasError = servicesError || projectsError || teamError || messagesError;

  // ==================== RENDER ====================
  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className={`fixed top-4 left-1/2 z-50 px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 ${
              notification.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
            }`}
          >
            {notification.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
            {notification.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col fixed h-full z-30">
        <div className="p-5 border-b border-gray-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center font-black text-sm">
              AI
            </div>
            <div>
              <div className="font-bold text-sm">Africa Infotech</div>
              <div className="text-xs text-gray-400">Admin Panel</div>
            </div>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.count !== undefined && item.count > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === item.id ? 'bg-white/20' : 'bg-gray-700'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-red-600/20 hover:text-red-400 rounded-xl text-sm font-medium transition-all"
          >
            <LogOut size={18} />
            {lang === 'fr' ? 'Déconnexion' : 'Logout'}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {sidebarItems.find(i => i.id === activeTab)?.label}
              </h1>
              <p className="text-sm text-gray-500">
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 size={14} className="animate-spin" />
                    {lang === 'fr' ? 'Chargement...' : 'Loading...'}
                  </span>
                ) : (
                  lang === 'fr' ? 'Données synchronisées avec Supabase' : 'Data synced with Supabase'
                )}
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder={lang === 'fr' ? 'Rechercher...' : 'Search...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-10 py-2 bg-gray-100 border border-gray-200 rounded-xl text-sm outline-none focus:border-blue-500 w-64"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Refresh Button */}
              <button
                onClick={() => {
                  refetchServices();
                  refetchProjects();
                  refetchTeam();
                  refetchMessages();
                  showNotif(lang === 'fr' ? 'Données actualisées' : 'Data refreshed');
                }}
                className="p-2 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                title={lang === 'fr' ? 'Actualiser' : 'Refresh'}
              >
                <RefreshCw size={18} className="text-gray-600" />
              </button>

              {/* User */}
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {user?.email?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-gray-900">Admin</div>
                  <div className="text-xs text-gray-500 truncate max-w-[120px]">
                    {user?.email || 'admin@example.com'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {/* Error State */}
          {hasError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 flex items-center gap-3">
              <AlertCircle className="text-red-500" />
              <div>
                <p className="font-medium text-red-700">
                  {lang === 'fr' ? 'Erreur de chargement' : 'Loading error'}
                </p>
                <p className="text-sm text-red-600">
                  {lang === 'fr' ? 'Vérifiez votre connexion et les permissions.' : 'Check your connection and permissions.'}
                </p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-500">
                  {lang === 'fr' ? 'Chargement des données...' : 'Loading data...'}
                </p>
              </div>
            </div>
          )}

          {/* Content based on tab */}
          {!isLoading && (
            <>
              {activeTab === 'dashboard' && (
                <DashboardTab 
                  stats={stats} 
                  messages={allMessages.slice(0, 5)} 
                  lang={lang}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDeleteMessage}
                />
              )}

              {activeTab === 'services' && (
                <DataTable
                  title="Services"
                  data={filteredServices}
                  lang={lang}
                  type="service"
                  onAdd={() => openModal('add', 'service')}
                  onEdit={(item) => openModal('edit', 'service', item)}
                  onDelete={(item) => openModal('delete', 'service', item)}
                  onRefresh={refetchServices}
                  renderItem={(item) => (
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${item.color}-100 text-${item.color}-600`}>
                        {iconMap[item.icon] ? React.createElement(iconMap[item.icon], { size: 24 }) : <Globe size={24} />}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{item.title_fr}</h3>
                        <p className="text-sm text-gray-500 truncate">{item.description_fr}</p>
                      </div>
                      {!item.is_active && (
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                          {lang === 'fr' ? 'Inactif' : 'Inactive'}
                        </span>
                      )}
                    </div>
                  )}
                />
              )}

              {activeTab === 'projects' && (
                <DataTable
                  title={lang === 'fr' ? 'Projets' : 'Projects'}
                  data={filteredProjects}
                  lang={lang}
                  type="project"
                  onAdd={() => openModal('add', 'project')}
                  onEdit={(item) => openModal('edit', 'project', item)}
                  onDelete={(item) => openModal('delete', 'project', item)}
                  onRefresh={refetchProjects}
                  renderItem={(item) => (
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-12 rounded-lg overflow-hidden bg-gray-100">
                        {item.image ? (
                          <img src={item.image} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <FolderKanban size={20} />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{item.title_fr}</h3>
                        <p className="text-sm text-gray-500">{item.client} • {item.year}</p>
                      </div>
                      {item.featured && (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full">
                          ⭐ {lang === 'fr' ? 'Vedette' : 'Featured'}
                        </span>
                      )}
                    </div>
                  )}
                />
              )}

              {activeTab === 'team' && (
                <DataTable
                  title={lang === 'fr' ? 'Équipe' : 'Team'}
                  data={filteredTeam}
                  lang={lang}
                  type="member"
                  onAdd={() => openModal('add', 'member')}
                  onEdit={(item) => openModal('edit', 'member', item)}
                  onDelete={(item) => openModal('delete', 'member', item)}
                  onRefresh={refetchTeam}
                  renderItem={(item) => (
                    <div className="flex items-center gap-4">
                      <img
                        src={item.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=random`}
                        alt={item.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-500">{item.role_fr}</p>
                      </div>
                      {!item.is_active && (
                        <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                          {lang === 'fr' ? 'Inactif' : 'Inactive'}
                        </span>
                      )}
                    </div>
                  )}
                />
              )}

              {activeTab === 'messages' && (
                <MessagesTable
                  messages={contactMessages}
                  lang={lang}
                  title={lang === 'fr' ? 'Messages de Contact' : 'Contact Messages'}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDeleteMessage}
                  onRefresh={refetchMessages}
                />
              )}

              {activeTab === 'quotes' && (
                <MessagesTable
                  messages={quoteMessages}
                  lang={lang}
                  title={lang === 'fr' ? 'Demandes de Devis' : 'Quote Requests'}
                  isQuote
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDeleteMessage}
                  onRefresh={refetchMessages}
                />
              )}
            </>
          )}
        </div>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {modal.isOpen && (
          <Modal
            modal={modal}
            lang={lang}
            onClose={closeModal}
            onSave={handleSave}
            onDelete={handleDelete}
            onChange={(data) => setModal({ ...modal, data })}
            isLoading={
              createService.isPending || updateService.isPending || deleteService.isPending ||
              createProject.isPending || updateProject.isPending || deleteProject.isPending ||
              createMember.isPending || updateMember.isPending || deleteMember.isPending
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ==================== SUB COMPONENTS ====================

// Dashboard Tab
const DashboardTab: React.FC<{
  stats: any[];
  messages: any[];
  lang: string;
  onMarkAsRead: (id: number) => void;
  onDelete: (id: number) => void;
}> = ({ stats, messages, lang, onMarkAsRead, onDelete }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
        >
          <div className="flex items-start justify-between">
            <div className={`p-3 ${stat.color} rounded-xl text-white`}>
              <stat.icon size={20} />
            </div>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
              {stat.change}
            </span>
          </div>
          <div className="mt-4">
            <div className="text-3xl font-black text-gray-900">{stat.value}</div>
            <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Recent Messages */}
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="p-5 border-b border-gray-100">
        <h3 className="font-bold text-gray-900">
          {lang === 'fr' ? 'Messages récents' : 'Recent messages'}
        </h3>
      </div>
      {messages.length === 0 ? (
        <div className="p-10 text-center text-gray-500">
          {lang === 'fr' ? 'Aucun message' : 'No messages'}
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {messages.map((msg: any) => (
            <div key={msg.id} className={`p-4 hover:bg-gray-50 ${!msg.read ? 'bg-blue-50/30' : ''}`}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                  msg.type === 'quote' ? 'bg-green-500' : 'bg-blue-500'
                }`}>
                  {msg.name?.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{msg.name}</span>
                    {!msg.read && <span className="w-2 h-2 bg-blue-500 rounded-full" />}
                  </div>
                  <p className="text-sm text-gray-600 truncate">{msg.subject}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-1">
                  {!msg.read && (
                    <button onClick={() => onMarkAsRead(msg.id)} className="p-1.5 hover:bg-green-50 text-green-600 rounded">
                      <Check size={14} />
                    </button>
                  )}
                  <button onClick={() => onDelete(msg.id)} className="p-1.5 hover:bg-red-50 text-red-600 rounded">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
);

// Generic Data Table
const DataTable: React.FC<{
  title: string;
  data: any[];
  lang: string;
  type: 'service' | 'project' | 'member';
  onAdd: () => void;
  onEdit: (item: any) => void;
  onDelete: (item: any) => void;
  onRefresh: () => void;
  renderItem: (item: any) => React.ReactNode;
}> = ({ title, data, lang, type, onAdd, onEdit, onDelete, onRefresh, renderItem }) => (
  <div className="space-y-4">
    <div className="flex items-center justify-between">
      <p className="text-gray-500 text-sm">{data.length} {title.toLowerCase()}</p>
      <div className="flex gap-2">
        <button onClick={onRefresh} className="p-2 bg-gray-100 hover:bg-gray-200 rounded-xl">
          <RefreshCw size={18} className="text-gray-600" />
        </button>
        <button onClick={onAdd} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">
          <Plus size={16} /> {lang === 'fr' ? 'Ajouter' : 'Add'}
        </button>
      </div>
    </div>

    {data.length === 0 ? (
      <div className="bg-white rounded-xl p-10 text-center text-gray-500">
        {lang === 'fr' ? 'Aucune donnée' : 'No data'}
      </div>
    ) : (
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
            {renderItem(item)}
            <div className="flex gap-2 ml-4">
              <button onClick={() => onEdit(item)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg">
                <Edit2 size={16} />
              </button>
              <button onClick={() => onDelete(item)} className="p-2 hover:bg-red-50 text-red-600 rounded-lg">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Messages Table
const MessagesTable: React.FC<{
  messages: any[];
  lang: string;
  title: string;
  isQuote?: boolean;
  onMarkAsRead: (id: number) => void;
  onDelete: (id: number) => void;
  onRefresh: () => void;
}> = ({ messages, lang, title, isQuote, onMarkAsRead, onDelete, onRefresh }) => (
  <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
    <div className="p-5 border-b border-gray-100 flex items-center justify-between">
      <h3 className="font-bold text-gray-900">{title}</h3>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">{messages.length} messages</span>
        <button onClick={onRefresh} className="p-2 hover:bg-gray-100 rounded-lg">
          <RefreshCw size={16} className="text-gray-500" />
        </button>
      </div>
    </div>

    {messages.length === 0 ? (
      <div className="p-10 text-center text-gray-500">
        {lang === 'fr' ? 'Aucun message' : 'No messages'}
      </div>
    ) : (
      <div className="divide-y divide-gray-100">
        {messages.map((msg) => (
          <div key={msg.id} className={`p-5 hover:bg-gray-50 ${!msg.read ? 'bg-blue-50/30' : ''}`}>
            <div className="flex items-start gap-4">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center text-white font-bold ${
                isQuote ? 'bg-green-500' : 'bg-blue-500'
              }`}>
                {msg.name?.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-gray-900">{msg.name}</span>
                  {!msg.read && <span className="w-2 h-2 bg-blue-500 rounded-full" />}
                </div>
                <p className="text-sm text-gray-600 font-medium">{msg.subject}</p>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{msg.message}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                  <span>{msg.email}</span>
                  {msg.company && <span>• {msg.company}</span>}
                  <span>• {new Date(msg.created_at).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="flex gap-2">
                {!msg.read && (
                  <button onClick={() => onMarkAsRead(msg.id)} className="p-2 hover:bg-green-50 text-green-600 rounded-lg">
                    <Check size={16} />
                  </button>
                )}
                <button onClick={() => window.open(`mailto:${msg.email}?subject=Re: ${msg.subject}`)} className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg">
                  <Mail size={16} />
                </button>
                <button onClick={() => onDelete(msg.id)} className="p-2 hover:bg-red-50 text-red-600 rounded-lg">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Modal Component (simplified)
const Modal: React.FC<{
  modal: ModalState;
  lang: string;
  onClose: () => void;
  onSave: () => void;
  onDelete: () => void;
  onChange: (data: any) => void;
  isLoading: boolean;
}> = ({ modal, lang, onClose, onSave, onDelete, onChange, isLoading }) => {
  const { mode, type, data } = modal;

  const updateField = (field: string, value: any) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            {mode === 'delete' ? (lang === 'fr' ? 'Confirmer la suppression' : 'Confirm deletion') :
             mode === 'add' ? (lang === 'fr' ? 'Ajouter' : 'Add') :
             (lang === 'fr' ? 'Modifier' : 'Edit')}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {mode === 'delete' ? (
            <div className="text-center">
              <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <p className="text-gray-600 mb-6">
                {lang === 'fr' ? 'Cette action est irréversible.' : 'This action cannot be undone.'}
              </p>
              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold">
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
                <button onClick={onDelete} disabled={isLoading} className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Trash2 size={16} />}
                  {lang === 'fr' ? 'Supprimer' : 'Delete'}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Service Form */}
              {type === 'service' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre (FR)</label>
                      <input
                        type="text"
                        value={data?.title_fr || ''}
                        onChange={(e) => updateField('title_fr', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Title (EN)</label>
                      <input
                        type="text"
                        value={data?.title_en || ''}
                        onChange={(e) => updateField('title_en', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description (FR)</label>
                    <textarea
                      value={data?.description_fr || ''}
                      onChange={(e) => updateField('description_fr', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description (EN)</label>
                    <textarea
                      value={data?.description_en || ''}
                      onChange={(e) => updateField('description_en', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                </>
              )}

              {/* Project Form */}
              {type === 'project' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Titre (FR)</label>
                      <input
                        type="text"
                        value={data?.title_fr || ''}
                        onChange={(e) => updateField('title_fr', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                      <input
                        type="text"
                        value={data?.client || ''}
                        onChange={(e) => updateField('client', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Member Form */}
              {type === 'member' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                    <input
                      type="text"
                      value={data?.name || ''}
                      onChange={(e) => updateField('name', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Rôle (FR)</label>
                      <input
                        type="text"
                        value={data?.role_fr || ''}
                        onChange={(e) => updateField('role_fr', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Role (EN)</label>
                      <input
                        type="text"
                        value={data?.role_en || ''}
                        onChange={(e) => updateField('role_en', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button onClick={onClose} className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-semibold">
                  {lang === 'fr' ? 'Annuler' : 'Cancel'}
                </button>
                <button onClick={onSave} disabled={isLoading} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2">
                  {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  {lang === 'fr' ? 'Enregistrer' : 'Save'}
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DashboardPage;