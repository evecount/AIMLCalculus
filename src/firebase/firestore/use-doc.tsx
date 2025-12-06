'use client';
import { useState, useEffect } from 'react';
import {
  onSnapshot,
  doc,
  type DocumentData,
} from 'firebase/firestore';
import { useFirestore } from '../provider';

export function useDoc<T = DocumentData>(
  collectionName: string,
  documentId: string,
) {
  const firestore = useFirestore();
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!documentId) {
      setLoading(false);
      setData(null);
      return;
    }

    const docRef = doc(firestore, collectionName, documentId);

    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setData({ id: docSnap.id, ...docSnap.data() } as T);
        } else {
          setData(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [collectionName, documentId, firestore]);

  return { data, loading, error };
}
