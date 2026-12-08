import { useContext } from 'react';
import { FontSizeContext } from '../context/FontSizeContext.js';

export default function useFontSize() {
  const context = useContext(FontSizeContext);
  if (!context) {
    throw new Error('useFontSize must be used within FontSizeProvider');
  }
  return context;
}