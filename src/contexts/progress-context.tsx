'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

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
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (item) {
        setCompletedTopics(new Set(JSON.parse(item)));
      }
    } catch (error) {
      console.warn('Error reading from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(Array.from(completedTopics)));
      } catch (error) {
        console.warn('Error writing to localStorage', error);
      }
    }
  }, [completedTopics, isLoaded]);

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
