const common = {
  radius: '6px',
  transitionDuration: '200ms',
};

export const lightTheme = {
  ...common,
  colors: {
    background: '#f8f9fa',
    surface: '#ffffff',
    textPrimary: '#212529',
    textSecondary: '#6c757d',
    border: '#dee2e6',
    primary: '#0d6efd',
    primaryHover: '#0b5ed7',
    primaryText: '#ffffff',
    tagNew: '#198754',
    tagPromo: '#dc3545',
    tagText: '#ffffff',
    rating: '#ffc107',
    skeleton: '#e0e0e0',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  },
};

export const darkTheme = {
  ...common,
  colors: {
    background: '#121212',
    surface: '#1e1e1e',
    textPrimary: '#e0e0e0',
    textSecondary: '#adb5bd',
    border: '#343a40',
    primary: '#3b82f6',
    primaryHover: '#2563eb',
    primaryText: '#ffffff',
    tagNew: '#22c55e',
    tagPromo: '#ef4444',
    skeleton: '#333',
  },
  shadows: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.2)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.2)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.3), 0 4px 6px -4px rgb(0 0 0 / 0.2)',
  },
};