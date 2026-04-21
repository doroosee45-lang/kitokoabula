// contexts/SecteurContext.jsx
import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import axios from 'axios';

const SecteurContext = createContext();

export const useSecteur = () => useContext(SecteurContext);

export const SecteurProvider = ({ children }) => {
  const [projects, setProjects] = useState({});

  const fetchProjects = useCallback(async (secteur) => {
    try {
      // GET /api/secteurs/:category
      const res = await axios.get(`/api/secteurs/${secteur}`);
      setProjects(prev => ({ ...prev, [secteur]: res.data }));
    } catch (err) {
      console.error('fetchProjects error:', err);
    }
  }, []);

  const getProjects = useCallback((secteur) => {
    return projects[secteur] || [];
  }, [projects]);

  const addProject = useCallback(async (project) => {
    const category = project.category;
    try {
      // ✅ POST /api/secteurs/:category  (route maintenant existante)
      const res = await axios.post(`/api/secteurs/${category}`, project);
      setProjects(prev => ({
        ...prev,
        [category]: [...(prev[category] || []), res.data],
      }));
      return res.data;
    } catch (err) {
      console.error('addProject error:', err.response?.data || err.message);
      throw err;
    }
  }, []);

  const deleteProject = useCallback(async (secteur, id) => {
    try {
      // ✅ DELETE /api/secteurs/:category/:id  (route maintenant existante)
      await axios.delete(`/api/secteurs/${secteur}/${id}`);
      setProjects(prev => ({
        ...prev,
        [secteur]: (prev[secteur] || []).filter(p => p._id !== id && p.id !== id),
      }));
    } catch (err) {
      console.error('deleteProject error:', err.response?.data || err.message);
      throw err;
    }
  }, []);

  const value = useMemo(
    () => ({ getProjects, fetchProjects, addProject, deleteProject }),
    [getProjects, fetchProjects, addProject, deleteProject]
  );

  return (
    <SecteurContext.Provider value={value}>
      {children}
    </SecteurContext.Provider>
  );
};