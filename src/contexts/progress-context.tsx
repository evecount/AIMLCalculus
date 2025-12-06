'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useUser, useFirebase } from '@/firebase';
import { doc, setDoc, getDoc, collection } from 'firebase/firestore';

interface ProgressContextType {
  completedTopics: Set<string>;
  toggleTopic: (topicId: string) => void;
  isCompleted: (topicId: string) => boolean;
  totalTopics: number;
  completedCount: number;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'calculus-conqueror-progress';

export function ProgressProvider({ children, totalTopics }: { children: ReactNode; totalTopics: number }) {
  const { user, loading: userLoading } = useUser();
  const { firestore } = useFirebase();
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Effect to load progress from localStorage or Firestore
  useEffect(() => {
    async function loadProgress() {
      if (userLoading) return;

      let initialTopics = new Set<string>();
      if (user && firestore) {
        // User is logged in, try loading from Firestore
        const progressRef = doc(firestore, `users/${user.uid}/progress`, 'main');
        try {
          const docSnap = await getDoc(progressRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.completedTopics) {
              initialTopics = new Set(Object.keys(data.completedTopics).filter(key => data.completedTopics[key]));
            }
          }
        } catch (error) {
          console.warn('Error reading from Firestore', error);
          // Fallback to localStorage if firestore fails
          const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
          if (item) {
            initialTopics = new Set(JSON.parse(item));
          }
        }
      } else {
        // User is not logged in, load from localStorage
        const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
        if (item) {
          initialTopics = new Set(JSON.parse(item));
        }
      }
      setCompletedTopics(initialTopics);
      setIsLoaded(true);
    }
    loadProgress();
  }, [user, userLoading, firestore]);

  // Effect to save progress
  useEffect(() => {
    async function saveProgress() {
      if (!isLoaded) return;

      if (user && firestore) {
        // User is logged in, save to Firestore
        const progressRef = doc(firestore, `users/${user.uid}/progress`, 'main');
        const progressData = {
          completedTopics: Array.from(completedTopics).reduce((obj, topicId) => {
            obj[topicId] = true;
            return obj;
          }, {} as Record<string, boolean>),
        };
        try {
          await setDoc(progressRef, progressData, { merge: true });
        } catch (error) {
          console.warn('Error writing to Firestore', error);
        }
      } else {
        // User is not logged in, save to localStorage
        try {
          window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(completedTopics)));
        } catch (error) {
          console.warn('Error writing to localStorage', error);
        }
      }
    }
    saveProgress();
  }, [completedTopics, isLoaded, user, firestore]);
  
  // Effect to clear localStorage when user logs in
  useEffect(() => {
    if (user) {
      window.localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  }, [user]);

  const toggleTopic = useCallback((topicId: string) => {
    setCompletedTopics(prev => {
      const newSet = new Set(prev);
      if (newSet.has(topicId)) {
        newSet.delete(topicId);
      } else {
        newSet.add(topicId);
      }
      return newSet;
    });
  }, []);

  const isCompleted = useCallback((topicId: string) => completedTopics.has(topicId), [completedTopics]);

  const value = {
    completedTopics,
    toggleTopic,
    isCompleted,
    totalTopics,
    completedCount: completedTopics.size,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
