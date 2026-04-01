import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    console.error('❌ useAuth called outside AuthProvider! This can happen during HMR.');
    
    // During development, provide a fallback to prevent crashes during HMR
    if (import.meta.env.DEV) {
      console.warn('⚠️ Providing fallback auth context for development HMR');
      return {
        currentUser: null,
        isLoading: false,
        isAuthenticated: false,
        isAdmin: false,
        login: () => ({ success: false }),
        register: () => ({ success: false }),
        logout: () => {},
        updateProfile: () => {}
      };
    }
    
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('eduweb-current-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('eduweb-current-user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('eduweb-current-user');
    }
  }, [currentUser]);

  const login = (email, password, users) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      setCurrentUser(userWithoutPassword);
      return { success: true, user: userWithoutPassword };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const register = (userData, addUser) => {
    const newUser = addUser(userData);
    const { password, ...userWithoutPassword } = newUser;
    setCurrentUser(userWithoutPassword);
    return { success: true, user: userWithoutPassword };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateCurrentUser = (updates) => {
    setCurrentUser(prev => ({ ...prev, ...updates }));
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isLoading,
        login,
        register,
        logout,
        updateCurrentUser,
        isAuthenticated: !!currentUser,
        isAdmin: currentUser?.role === 'admin',
        isUser: currentUser?.role === 'user'
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};