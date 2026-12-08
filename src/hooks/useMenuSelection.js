import { useContext } from 'react';
import { MenuSelectionContext } from '../context/MenuSelectionContext.js';

export default function useMenuSelection() {
  const context = useContext(MenuSelectionContext);
  if (context === null) {
    throw new Error('useMenuSelection must be used within MenuSelectionProvider');
  }
  return context;
}