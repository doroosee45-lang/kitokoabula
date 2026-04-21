/**
 * SecteurContext.jsx  ← remplace l'ancien fichier
 *
 * API identique à l'ancienne version localStorage :
 *   useSecteur() → { getProjects, addProject, deleteProject, data }
 *
 * Différence unique côté AddSecteurProject :
 *   addProject(secteur, formData, imageFile, galleryFiles)
 *   au lieu de addProject(secteur, { ...form, image: base64 })
 */
import React, { createContext, useContext, useState, useCallback } from 'react';

const SecteurContext = createContext();

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// ─── Helper fetch JSON ────────────────────────────────────
const apiFetch = async (url, opts = {}) => {
  const token = localStorage.getItem('auth_token');
  const res   = await fetch(url, {
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...opts.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `Erreur ${res.status}`);
  return data;
};

// ─── Helper fetch FormData (upload) ──────────────────────
const apiFetchForm = async (url, formData, method = 'POST') => {
  const token = localStorage.getItem('auth_token');
  const res   = await fetch(url, {
    method,
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || `Erreur ${res.status}`);
  return data;
};

export const SecteurProvider = ({ children }) => {
  // Cache local : { architecture: [...], btp: [...], ... }
  const [data,    setData]    = useState({});
  const [loading, setLoading] = useState({});

  // ── Charger les projets d'un secteur depuis l'API ──────
  const fetchSecteur = useCallback(async (secteur) => {
    if (loading[secteur]) return;
    setLoading(l => ({ ...l, [secteur]: true }));
    try {
      const res = await apiFetch(`${API_URL}/projects?category=${secteur}&limit=100`);
      setData(d => ({ ...d, [secteur]: res.data || [] }));
    } catch (err) {
      console.error(`[SecteurContext] fetchSecteur(${secteur}) :`, err.message);
      setData(d => ({ ...d, [secteur]: [] }));
    } finally {
      setLoading(l => ({ ...l, [secteur]: false }));
    }
  }, [loading]);

  // ── getProjects(secteur) ────────────────────────────────
  // Comportement identique à l'ancienne version :
  // retourne un tableau synchrone ET déclenche le fetch si nécessaire
  const getProjects = useCallback((secteur) => {
    if (data[secteur] === undefined && !loading[secteur]) {
      fetchSecteur(secteur);
    }
    return data[secteur] || [];
  }, [data, loading, fetchSecteur]);

  // ── addProject(secteur, formData, imageFile, galleryFiles) ─
  // imageFile   : objet File (l'image principale)
  // galleryFiles: tableau de File (galerie, optionnel)
  const addProject = useCallback(async (secteur, formData, imageFile, galleryFiles = []) => {
    const form = new FormData();

    // Champs texte
    form.append('category',    secteur);
    form.append('title',       formData.title);
    form.append('sector',      formData.sector);
    form.append('location',    formData.location);
    form.append('description', formData.description);
    form.append('year',        formData.year   || String(new Date().getFullYear()));
    form.append('status',      formData.status || 'En cours');

    // Détails (tableau → JSON string)
    const details = Array.isArray(formData.details)
      ? formData.details.filter(d => d.trim())
      : [];
    form.append('details', JSON.stringify(details));

    // Fichiers
    if (imageFile) form.append('image', imageFile);
    galleryFiles.forEach(f => form.append('gallery', f));

    const res = await apiFetchForm(`${API_URL}/projects`, form, 'POST');
    const project = res.data;

    // Mettre à jour le cache local
    setData(d => ({
      ...d,
      [secteur]: [project, ...(d[secteur] || [])],
    }));

    return project._id;
  }, []);

  // ── deleteProject(secteur, id) ─────────────────────────
  const deleteProject = useCallback(async (secteur, id) => {
    await apiFetch(`${API_URL}/projects/${id}`, { method: 'DELETE' });

    setData(d => ({
      ...d,
      [secteur]: (d[secteur] || []).filter(p => p._id !== id && p.id !== id),
    }));
  }, []);

  // ── refreshSecteur(secteur) ────────────────────────────
  const refreshSecteur = useCallback(async (secteur) => {
    setLoading(l => ({ ...l, [secteur]: true }));
    try {
      const res = await apiFetch(`${API_URL}/projects?category=${secteur}&limit=100`);
      setData(d => ({ ...d, [secteur]: res.data || [] }));
    } finally {
      setLoading(l => ({ ...l, [secteur]: false }));
    }
  }, []);

  return (
    <SecteurContext.Provider value={{
      data,            // ← exposé comme avant pour compatibilité
      getProjects,
      addProject,
      deleteProject,
      refreshSecteur,
      loading,
    }}>
      {children}
    </SecteurContext.Provider>
  );
};

export const useSecteur = () => {
  const ctx = useContext(SecteurContext);
  if (!ctx) throw new Error('useSecteur must be used within a SecteurProvider');
  return ctx;
};

export default SecteurContext;
