import React, { createContext, useContext, useState } from 'react';
import type { MenuItem } from '../data/menus';


interface EnquiryContextType {
  selectedItems: MenuItem[];
  addItem: (item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  clearItems: () => void;
  isItemAdded: (itemId: string) => boolean;
  isEnquiryModalOpen: boolean;
  openEnquiryModal: (initialEvent?: string) => void;
  closeEnquiryModal: () => void;
  activeDrawerItem: MenuItem | null;
  openDrawerItem: (item: MenuItem) => void;
  closeDrawerItem: () => void;
  selectedEventType: string;
}

const EnquiryContext = createContext<EnquiryContextType | undefined>(undefined);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedItems, setSelectedItems] = useState<MenuItem[]>([]);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState<boolean>(false);
  const [selectedEventType, setSelectedEventType] = useState<string>('Wedding');
  const [activeDrawerItem, setActiveDrawerItem] = useState<MenuItem | null>(null);

  const addItem = (item: MenuItem) => {
    setSelectedItems((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  const removeItem = (itemId: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const clearItems = () => {
    setSelectedItems([]);
  };

  const isItemAdded = (itemId: string) => {
    return selectedItems.some((i) => i.id === itemId);
  };

  const openEnquiryModal = (initialEvent?: string) => {
    if (initialEvent) setSelectedEventType(initialEvent);
    setIsEnquiryModalOpen(true);
  };

  const closeEnquiryModal = () => {
    setIsEnquiryModalOpen(false);
  };

  const openDrawerItem = (item: MenuItem) => {
    setActiveDrawerItem(item);
  };

  const closeDrawerItem = () => {
    setActiveDrawerItem(null);
  };

  return (
    <EnquiryContext.Provider
      value={{
        selectedItems,
        addItem,
        removeItem,
        clearItems,
        isItemAdded,
        isEnquiryModalOpen,
        openEnquiryModal,
        closeEnquiryModal,
        activeDrawerItem,
        openDrawerItem,
        closeDrawerItem,
        selectedEventType,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => {
  const context = useContext(EnquiryContext);
  if (!context) {
    throw new Error('useEnquiry must be used within an EnquiryProvider');
  }
  return context;
};
