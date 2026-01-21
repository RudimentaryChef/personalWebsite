import { createContext, useContext, useState, useEffect } from 'react';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { auth } from '../firebase/config';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;

  async function login(email, password) {
    setError('');

    // Extra security: only allow the admin email
    if (email !== adminEmail) {
      setError('Unauthorized email address');
      throw new Error('Unauthorized email address');
    }

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      return result;
    } catch (err) {
      setError('Invalid credentials');
      throw err;
    }
  }

  function logout() {
    return signOut(auth);
  }

  function isAdmin() {
    return currentUser && currentUser.email === adminEmail;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser,
    login,
    logout,
    isAdmin,
    error,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
