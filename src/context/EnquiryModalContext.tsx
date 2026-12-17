import React, { createContext, useCallback, useContext, useState } from 'react';

export interface OpenEnquiryOptions {
  topic?: string;
  source?: string;
}

interface EnquiryModalContextValue {
  isOpen: boolean;
  topic: string;
  source: string;
  openEnquiry: (options?: OpenEnquiryOptions) => void;
  closeEnquiry: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | undefined>(undefined);

export const EnquiryModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState('');
  const [source, setSource] = useState('Website');

  const openEnquiry = useCallback((options?: OpenEnquiryOptions) => {
    setTopic(options?.topic || '');
    setSource(options?.source || 'Website');
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryModalContext.Provider value={{ isOpen, topic, source, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryModalContext.Provider>
  );
};

export const useEnquiryModal = (): EnquiryModalContextValue => {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error('useEnquiryModal must be used within an EnquiryModalProvider');
  }
  return ctx;
};
