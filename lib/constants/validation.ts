export const VALIDATION_RULES = {
  EMAIL: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: 'Format email tidak valid',
    maxLength: 255,
  },
  PASSWORD: {
    minLength: 8,
    maxLength: 128,
    requireUppercase: true,
    requireLowercase: true,
    requireNumber: true,
    requireSpecial: false,
  },
  PHONE: {
    pattern: /^\+?[1-9]\d{1,14}$/,
    message: 'Format nomor telepon tidak valid',
    minLength: 10,
    maxLength: 15,
  },
  USERNAME: {
    pattern: /^[a-zA-Z0-9_-]+$/,
    message: 'Username hanya boleh mengandung huruf, angka, underscore, dan dash',
    minLength: 3,
    maxLength: 30,
  },
  NAME: {
    minLength: 2,
    maxLength: 100,
    pattern: /^[a-zA-Z\s'-]+$/,
    message: 'Nama hanya boleh mengandung huruf',
  },
  URL: {
    pattern: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
    message: 'Format URL tidak valid',
  },
  SLUG: {
    pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    message: 'Slug hanya boleh mengandung huruf kecil, angka, dan dash',
    minLength: 3,
    maxLength: 100,
  },
  TEXT: {
    minLength: 1,
    maxLength: 1000,
  },
  DESCRIPTION: {
    minLength: 10,
    maxLength: 5000,
  },
  TITLE: {
    minLength: 3,
    maxLength: 200,
  },
} as const;

export const PASSWORD_STRENGTH = {
  WEAK: 0,
  FAIR: 1,
  GOOD: 2,
  STRONG: 3,
  VERY_STRONG: 4,
} as const;

export const calculatePasswordStrength = (password: string): number => {
  let strength = 0;
  
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  
  return Math.min(strength, 4);
};

export const getPasswordStrengthLabel = (strength: number): string => {
  const labels = ['Sangat Lemah', 'Lemah', 'Cukup', 'Kuat', 'Sangat Kuat'];
  return labels[strength] || 'Sangat Lemah';
};

export const getPasswordStrengthColor = (strength: number): string => {
  const colors = ['red', 'orange', 'yellow', 'green', 'emerald'];
  return colors[strength] || 'red';
};

export const validateEmail = (email: string): boolean => {
  return VALIDATION_RULES.EMAIL.pattern.test(email) && email.length <= VALIDATION_RULES.EMAIL.maxLength;
};

export const validatePhone = (phone: string): boolean => {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= VALIDATION_RULES.PHONE.minLength && 
         cleaned.length <= VALIDATION_RULES.PHONE.maxLength;
};

export const validateUsername = (username: string): boolean => {
  return VALIDATION_RULES.USERNAME.pattern.test(username) &&
         username.length >= VALIDATION_RULES.USERNAME.minLength &&
         username.length <= VALIDATION_RULES.USERNAME.maxLength;
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < VALIDATION_RULES.PASSWORD.minLength) {
    errors.push(`Minimal ${VALIDATION_RULES.PASSWORD.minLength} karakter`);
  }
  
  if (password.length > VALIDATION_RULES.PASSWORD.maxLength) {
    errors.push(`Maksimal ${VALIDATION_RULES.PASSWORD.maxLength} karakter`);
  }
  
  if (VALIDATION_RULES.PASSWORD.requireUppercase && !/[A-Z]/.test(password)) {
    errors.push('Harus mengandung huruf besar');
  }
  
  if (VALIDATION_RULES.PASSWORD.requireLowercase && !/[a-z]/.test(password)) {
    errors.push('Harus mengandung huruf kecil');
  }
  
  if (VALIDATION_RULES.PASSWORD.requireNumber && !/\d/.test(password)) {
    errors.push('Harus mengandung angka');
  }
  
  if (VALIDATION_RULES.PASSWORD.requireSpecial && !/[^a-zA-Z0-9]/.test(password)) {
    errors.push('Harus mengandung karakter spesial');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
};
