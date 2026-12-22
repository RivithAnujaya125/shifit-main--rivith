import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultPartners } from '../data/defaultPartners';

const STORAGE_KEY = 'shifit_partners_v1';

const LEGACY_PARTNER_LOGO_MAP = {
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/stripe.svg': '/partners/stripe.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/nvidia.svg': '/partners/nvidia.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/amazonwebservices.svg': '/partners/amazonwebservices.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/vercel.svg': '/partners/vercel.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/openai.svg': '/partners/openai.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/supabase.svg': '/partners/supabase.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/figma.svg': '/partners/figma.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg': '/partners/github.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/googlecloud.svg': '/partners/googlecloud.svg',
  'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/docker.svg': '/partners/docker.svg',
};

function migratePartnerLogos(items) {
  return items.map((item) => {
    const mapped = LEGACY_PARTNER_LOGO_MAP[item?.logoUrl];
    return mapped ? { ...item, logoUrl: mapped } : item;
  });
}

const PartnerContext = createContext(null);

export function PartnerProvider({ children }) {
  const [partners, setPartners] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return migratePartnerLogos(parsed);
        }
      }
    } catch (err) {
      console.error('Failed to load partners from localStorage:', err);
    }
    return defaultPartners;
  });

  // Persist to localStorage whenever partners change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(partners));
    } catch (err) {
      console.error('Failed to save partners to localStorage:', err);
    }
  }, [partners]);

  // Add Partner
  const addPartner = (partnerData) => {
    const newPartner = {
      id: `partner-${Date.now()}`,
      name: partnerData.name?.trim() || 'New Partner',
      category: partnerData.category?.trim() || 'Technology Partner',
      websiteUrl: partnerData.websiteUrl?.trim() || '',
      logoUrl: partnerData.logoUrl || '',
      accentColor: partnerData.accentColor || '#00F0FF',
      active: partnerData.active !== undefined ? partnerData.active : true,
      createdAt: new Date().toISOString()
    };
    setPartners(prev => [newPartner, ...prev]);
    return newPartner;
  };

  // Update Partner
  const updatePartner = (id, updatedFields) => {
    setPartners(prev =>
      prev.map(p => (p.id === id ? { ...p, ...updatedFields } : p))
    );
  };

  // Delete Partner
  const deletePartner = (id) => {
    setPartners(prev => prev.filter(p => p.id !== id));
  };

  // Toggle active status
  const togglePartnerActive = (id) => {
    setPartners(prev =>
      prev.map(p => (p.id === id ? { ...p, active: !p.active } : p))
    );
  };

  // Reset to defaults
  const resetToDefaultPartners = () => {
    setPartners(defaultPartners);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultPartners));
    } catch (err) {
      console.error('Error resetting partners in localStorage:', err);
    }
  };

  return (
    <PartnerContext.Provider
      value={{
        partners,
        addPartner,
        updatePartner,
        deletePartner,
        togglePartnerActive,
        resetToDefaultPartners
      }}
    >
      {children}
    </PartnerContext.Provider>
  );
}

export function usePartners() {
  const context = useContext(PartnerContext);
  if (!context) {
    throw new Error('usePartners must be used within a PartnerProvider');
  }
  return context;
}
