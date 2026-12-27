const ERROR_MESSAGES: Record<string, string> = {
  'popup_closed': 'Login dibatalkan. Anda menutup popup login.',
  'popup_blocked': 'Popup diblokir oleh browser. Izinkan popup untuk situs ini.',
  'network': 'Koneksi bermasalah. Periksa internet Anda.',
  'timeout': 'Login timeout. Silakan coba lagi.',
  'cancelled': 'Login dibatalkan.',
  'oauth_error': 'Terjadi kesalahan dengan provider.',
  'invalid_credentials': 'Kredensial tidak valid.',
  'invalid login credentials': 'Email atau password salah.',
  'account_exists': 'Akun sudah terdaftar dengan metode lain.',
  'user already registered': 'Email ini sudah terdaftar.',
  'email already registered': 'Email ini sudah terdaftar.',
  'already registered': 'Akun ini sudah terdaftar.',
  'email_not_confirmed': 'Email belum dikonfirmasi. Periksa inbox Anda.',
  'email not confirmed': 'Email belum diverifikasi.',
  'provider_disabled': 'Provider ini belum diaktifkan.',
  'storage': 'Browser storage tidak tersedia. Aktifkan cookies.',
  'expired': 'Kode OTP sudah kedaluwarsa.',
  'invalid': 'Kode OTP tidak valid.',
  'invalid otp': 'Kode OTP tidak valid.',
  'rate limit': 'Terlalu banyak percobaan.',
  'weak password': 'Password terlalu lemah.',
  'invalid email': 'Format email tidak valid.',
  'user not found': 'Akun tidak ditemukan.',
};

export function sanitizeErrorMessage(message: string): string {
  if (!message) return 'Terjadi kesalahan. Silakan coba lagi.';
  
  const lowerMessage = message.toLowerCase();
  
  for (const [key, friendlyMessage] of Object.entries(ERROR_MESSAGES)) {
    if (lowerMessage.includes(key)) {
      return friendlyMessage;
    }
  }
  
  return 'Terjadi kesalahan. Silakan coba lagi.';
}

export function getOAuthErrorDetails(error: string | undefined): {
  title: string;
  description: string;
  shouldRetry: boolean;
} {
  if (!error) {
    return {
      title: 'Login gagal',
      description: 'Silakan coba lagi',
      shouldRetry: false,
    };
  }

  const lowerError = error.toLowerCase();

  if (lowerError.includes('timeout')) {
    return {
      title: 'Login timeout',
      description: 'Koneksi terlalu lama. Silakan coba lagi.',
      shouldRetry: true,
    };
  }

  if (lowerError.includes('popup_closed') || lowerError.includes('popup_blocked')) {
    return {
      title: 'Login dibatalkan',
      description: 'Anda menutup popup login atau popup diblokir',
      shouldRetry: false,
    };
  }

  if (lowerError.includes('account_exists')) {
    return {
      title: 'Akun sudah terdaftar',
      description: 'Silakan login dengan metode yang sama',
      shouldRetry: false,
    };
  }

  if (lowerError.includes('network')) {
    return {
      title: 'Koneksi bermasalah',
      description: 'Periksa koneksi internet Anda',
      shouldRetry: true,
    };
  }

  return {
    title: 'Login gagal',
    description: sanitizeErrorMessage(error),
    shouldRetry: false,
  };
}