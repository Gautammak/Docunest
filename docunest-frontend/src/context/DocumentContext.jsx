import { createContext, useContext } from 'react';
import { useDocumentsHook } from '../hooks/Documents/documentsHooks';

const DocumentContext = createContext(null);

export function DocumentProvider({ children }) {
    const documentsState = useDocumentsHook();

    return (<DocumentContext.Provider value={documentsState}>
      {children}
    </DocumentContext.Provider>);
}
export function useDocuments() {
    const ctx = useContext(DocumentContext);
    if (!ctx)
        throw new Error('useDocuments must be used within DocumentProvider');
    return ctx;
}
