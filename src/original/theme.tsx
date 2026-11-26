import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from '@/shared/config/theme';
export function themed<P extends object>(View: React.ComponentType<P>) {
  return function ThemedView(props: P) {
    return <ThemeProvider theme={theme}><View {...props}/></ThemeProvider>;
  };
}
