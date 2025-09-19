import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getSubscriptionStatus } from '../services/stripe';

interface User {
  id: string;
  email: string;
  customerId?: string;
  subscriptionStatus?: 'active' | 'trialing' | 'canceled' | 'past_due' | 'none';
  subscriptionPlan?: 'monthly' | 'annual' | 'none';
  currentPeriodEnd?: Date;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateSubscriptionStatus: () => Promise<void>;
  isSubscribed: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    checkSession();
  }, []);

  const checkSession = async () => {
    try {
      // Check localStorage or sessionStorage for user data
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);

        // Update subscription status if user has a customerId
        if (userData.customerId) {
          await updateUserSubscription(userData.customerId);
        }
      }
    } catch (error) {
      console.error('Error checking session:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      // In a real app, this would call your authentication API
      // For now, we'll simulate a login
      const response = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Login failed');
      }

      const userData = await response.json();

      // Store user data
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      // Update subscription status if available
      if (userData.customerId) {
        await updateUserSubscription(userData.customerId);
      }
    } catch (error) {
      console.error('Login error:', error);
      // For demo purposes, create a mock user
      const mockUser: User = {
        id: 'demo-user',
        email: email,
        subscriptionStatus: 'none',
        subscriptionPlan: 'none',
      };
      localStorage.setItem('user', JSON.stringify(mockUser));
      setUser(mockUser);
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const updateUserSubscription = async (customerId: string) => {
    try {
      const subscriptionData = await getSubscriptionStatus(customerId);

      setUser(prevUser => {
        if (!prevUser) return null;

        const updatedUser = {
          ...prevUser,
          subscriptionStatus: subscriptionData.status,
          subscriptionPlan: subscriptionData.plan,
          currentPeriodEnd: subscriptionData.currentPeriodEnd
            ? new Date(subscriptionData.currentPeriodEnd)
            : undefined,
        };

        // Update stored user
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return updatedUser;
      });
    } catch (error) {
      console.error('Error updating subscription status:', error);
    }
  };

  const updateSubscriptionStatus = async () => {
    if (user?.customerId) {
      await updateUserSubscription(user.customerId);
    }
  };

  const isSubscribed = (): boolean => {
    if (!user) return false;
    return user.subscriptionStatus === 'active' || user.subscriptionStatus === 'trialing';
  };

  const value: AuthContextType = {
    user,
    loading,
    login,
    logout,
    updateSubscriptionStatus,
    isSubscribed,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};