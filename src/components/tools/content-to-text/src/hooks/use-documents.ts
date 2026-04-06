import { useLocalStorage } from './use-local-storage';
import { AppDocument, DEFAULT_STYLE, SourceType } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';

export function useDocuments() {
  const [documents, setDocuments] = useLocalStorage<AppDocument[]>('textcraft_documents', []);

  const createDocument = (
    title: string,
    sourceType: SourceType,
    rawText: string,
    structuredContent: AppDocument['structuredContent']
  ) => {
    const newDoc: AppDocument = {
      id: uuidv4(),
      title,
      sourceType,
      rawText,
      structuredContent,
      styles: { ...DEFAULT_STYLE },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setDocuments((prev) => [newDoc, ...prev]);
    return newDoc;
  };

  const updateDocument = (id: string, updates: Partial<AppDocument>) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === id
          ? { ...doc, ...updates, updatedAt: new Date().toISOString() }
          : doc
      )
    );
  };

  const deleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };
  
  const clearAll = () => {
    setDocuments([]);
  };

  const getDocument = (id: string) => documents.find((d) => d.id === id);

  return {
    documents,
    createDocument,
    updateDocument,
    deleteDocument,
    getDocument,
    clearAll
  };
}
