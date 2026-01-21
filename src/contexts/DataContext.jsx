import { createContext, useContext, useState, useEffect } from 'react';
import {
  doc,
  getDoc,
  setDoc,
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  addDoc
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Default data (fallback when Firestore is empty or unavailable)
import { experience as defaultExperience } from '../data/experience';
import { projects as defaultProjects } from '../data/projects';

const defaultProfile = {
  name: 'Adi Krish',
  titles: ['ML Engineer', 'NLP Researcher', 'Full Stack Developer', 'Georgia Tech CS'],
  tagline: 'CS @ Georgia Tech | Meta ML Intern | Building AI systems that generate real-world impact',
  bio: 'CS student at Georgia Tech with a 4.0 GPA, passionate about machine learning and NLP. Meta ML intern who generated $5M/year in additional revenue. Recipient of the President\'s Undergraduate Research Award and Fusen Fellowship ($150K investment).',
  email: 'adikrish6824@gmail.com',
  phone: '678-599-8118',
  github: 'https://github.com/RudimentaryChef',
  linkedin: 'https://linkedin.com/in/adikrish1',
  stats: [
    { name: 'Machine Learning', level: 95, color: '#00ff00' },
    { name: 'NLP', level: 92, color: '#4ecdc4' },
    { name: 'Backend', level: 88, color: '#ffe66d' },
    { name: 'Data Science', level: 90, color: '#ff6b6b' },
    { name: 'Research', level: 94, color: '#6b9eff' }
  ],
  skills: {
    languages: ['Python', 'Java', 'C++', 'SQL', 'JavaScript', 'TypeScript', 'Kotlin'],
    ml: ['PyTorch', 'TensorFlow', 'BERT', 'Keras', 'Stable Baselines', 'OpenAI Gym'],
    backend: ['FastAPI', 'Flask', 'MySQL', 'MongoDB', 'Cloud Run', 'Docker'],
    tools: ['Git', 'Slurm', 'Google Cloud', 'Tableau', 'Pandas', 'React']
  }
};

const DataContext = createContext();

export function useData() {
  return useContext(DataContext);
}

export function DataProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [experience, setExperience] = useState(defaultExperience);
  const [projects, setProjects] = useState(defaultProjects);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data from Firestore
  async function fetchData() {
    setLoading(true);
    setError(null);

    try {
      // Fetch profile
      const profileDoc = await getDoc(doc(db, 'site', 'profile'));
      if (profileDoc.exists()) {
        setProfile(profileDoc.data());
      }

      // Fetch experience
      const expSnapshot = await getDocs(collection(db, 'experience'));
      if (!expSnapshot.empty) {
        const expData = expSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setExperience(expData.sort((a, b) => a.order - b.order));
      }

      // Fetch projects
      const projSnapshot = await getDocs(collection(db, 'projects'));
      if (!projSnapshot.empty) {
        const projData = projSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProjects(projData.sort((a, b) => a.order - b.order));
      }
    } catch (err) {
      console.log('Using default data (Firestore not configured or error):', err.message);
      // Keep using default data on error
    } finally {
      setLoading(false);
    }
  }

  // Save profile to Firestore
  async function saveProfile(data) {
    try {
      await setDoc(doc(db, 'site', 'profile'), data);
      setProfile(data);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Add new experience
  async function addExperience(data) {
    try {
      const docRef = await addDoc(collection(db, 'experience'), {
        ...data,
        order: experience.length
      });
      setExperience(prev => [...prev, { id: docRef.id, ...data, order: experience.length }]);
      return docRef.id;
    } catch (err) {
      setError(err.message);
      return null;
    }
  }

  // Update experience
  async function updateExperience(id, data) {
    try {
      await updateDoc(doc(db, 'experience', id), data);
      setExperience(prev => prev.map(exp => exp.id === id ? { ...exp, ...data } : exp));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Delete experience
  async function deleteExperience(id) {
    try {
      await deleteDoc(doc(db, 'experience', id));
      setExperience(prev => prev.filter(exp => exp.id !== id));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Add new project
  async function addProject(data) {
    try {
      const docRef = await addDoc(collection(db, 'projects'), {
        ...data,
        order: projects.length
      });
      setProjects(prev => [...prev, { id: docRef.id, ...data, order: projects.length }]);
      return docRef.id;
    } catch (err) {
      setError(err.message);
      return null;
    }
  }

  // Update project
  async function updateProject(id, data) {
    try {
      await updateDoc(doc(db, 'projects', id), data);
      setProjects(prev => prev.map(proj => proj.id === id ? { ...proj, ...data } : proj));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Delete project
  async function deleteProject(id) {
    try {
      await deleteDoc(doc(db, 'projects', id));
      setProjects(prev => prev.filter(proj => proj.id !== id));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // Initialize data from Firestore on mount
  async function initializeFirestore() {
    try {
      // Check if profile exists
      const profileDoc = await getDoc(doc(db, 'site', 'profile'));
      if (!profileDoc.exists()) {
        // Initialize with default data
        await setDoc(doc(db, 'site', 'profile'), defaultProfile);

        // Initialize experience
        for (let i = 0; i < defaultExperience.length; i++) {
          await addDoc(collection(db, 'experience'), { ...defaultExperience[i], order: i });
        }

        // Initialize projects
        for (let i = 0; i < defaultProjects.length; i++) {
          await addDoc(collection(db, 'projects'), { ...defaultProjects[i], order: i });
        }
      }
      await fetchData();
      return true;
    } catch (err) {
      console.log('Firestore initialization skipped:', err.message);
      setLoading(false);
      return false;
    }
  }

  useEffect(() => {
    initializeFirestore();
  }, []);

  const value = {
    profile,
    experience,
    projects,
    loading,
    error,
    saveProfile,
    addExperience,
    updateExperience,
    deleteExperience,
    addProject,
    updateProject,
    deleteProject,
    fetchData,
    initializeFirestore
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}
