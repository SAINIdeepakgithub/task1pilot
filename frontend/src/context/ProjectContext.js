// frontend/src/context/ProjectContext.js
import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

const ProjectContext = createContext();

const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  const fetchProjects = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const { data } = await axios.get('/projects');
      setProjects(data);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const createProject = async (projectName) => {
    try {
      const { data } = await axios.post('/projects', { name: projectName });
      setProjects(prevProjects => [...prevProjects, data]);
    } catch (error) {
      console.error('Failed to create project:', error);
      throw error;
    }
  };

  const addMember = async (projectId, email) => {
    try {
        const { data } = await axios.put(`/projects/${projectId}/members`, { email });
        // The response `data` is the updated members array. We can update our project state.
        setProjects(prevProjects =>
            prevProjects.map(p =>
                p._id === projectId ? { ...p, members: data } : p
            )
        );
    } catch (error) {
        console.error('Failed to add member:', error);
        throw error;
    }
  };

  return (
    <ProjectContext.Provider value={{ projects, loading, createProject, addMember, fetchProjects }}>
      {children}
    </ProjectContext.Provider>
  );
};

export { ProjectContext, ProjectProvider };
