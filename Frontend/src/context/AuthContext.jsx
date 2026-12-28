import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'cop_auth_session';
const REGISTERED_USERS_KEY = 'cop_registered_users';

/**
 * Clearly documented DEMO authentication for frontend-only operation.
 * Replace with real Spring Boot JWT authentication via cateringApi.auth in production.
 */
export const DEMO_ACCOUNTS = [
  {
    id: 'user-admin',
    name: 'Avery Sterling',
    email: 'admin@catering.com',
    password: 'Admin123',
    role: 'Admin',
    phone: '+1 (415) 555-0101',
    title: 'Executive Operations Director',
  },
  {
    id: 'user-manager',
    name: 'Marco Rossi',
    email: 'manager@catering.com',
    password: 'Manager123',
    role: 'Manager',
    phone: '+1 (415) 555-0142',
    title: 'Head Banquet Manager',
  },
  {
    id: 'user-customer',
    name: 'Eleanor Vance',
    email: 'customer@catering.com',
    password: 'Customer123',
    role: 'Customer',
    phone: '+1 (415) 890-2314',
    title: 'Client Account',
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.user) {
          setUser(parsed.user);
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  const getAllUsers = () => {
    try {
      const extra = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
      return [...DEMO_ACCOUNTS, ...extra];
    } catch {
      return DEMO_ACCOUNTS;
    }
  };

  const login = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const matched = getAllUsers().find(
      (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
    );

    if (!matched) {
      return { success: false, message: 'Invalid email or password. Please check your credentials.' };
    }

    const { password: _, ...safeUser } = matched;
    const session = {
      user: safeUser,
      token: `demo-jwt-${safeUser.role.toLowerCase()}-${Date.now()}`,
      isDemo: true,
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(safeUser);
    return { success: true, user: safeUser };
  };

  const register = ({ name, email, password, phone, role = 'Customer' }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const exists = getAllUsers().some((u) => u.email.toLowerCase() === normalizedEmail);
    if (exists) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: ['Admin', 'Manager', 'Customer'].includes(role) ? role : 'Customer',
      phone: phone || '+1 (415) 555-0199',
      title: role === 'Customer' ? 'Client Account' : `${role} Staff`,
    };

    const existingExtra = JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY) || '[]');
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify([...existingExtra, newUser]));

    const { password: _, ...safeUser } = newUser;
    const session = {
      user: safeUser,
      token: `demo-jwt-${safeUser.role.toLowerCase()}-${Date.now()}`,
      isDemo: true,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setUser(safeUser);
    return { success: true, user: safeUser };
  };

  const updateProfile = (updates) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...saved, user: updatedUser }));
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
};
