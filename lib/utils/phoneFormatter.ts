/**
 * @param phone
 * @returns
 */
export function cleanPhoneNumber(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * @param phone
 * @returns
 */
export function formatPhoneNumber(phone: string): string {
  const cleaned = cleanPhoneNumber(phone);
  
  if (cleaned.length <= 3) return cleaned;
  if (cleaned.length <= 7) return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 7)}-${cleaned.slice(7, 11)}`;
}

/**
 * @param phone
 * @returns
 */
export function normalizeToInternational(phone: string, defaultCountryCode: string = "+62"): string {
  const cleaned = cleanPhoneNumber(phone);
  
  if (cleaned.startsWith("0")) {
    return `${defaultCountryCode}${cleaned.slice(1)}`;
  }
  if (cleaned.startsWith("62")) {
    return `+${cleaned}`;
  }
  if (cleaned.startsWith("+")) {
    return cleaned;
  }

  return `${defaultCountryCode}${cleaned}`;
}

/**
 * @param phone 
 * @returns Boolean
 */
export function isValidPhoneNumber(phone: string): boolean {
  const normalized = normalizeToInternational(phone);
  const regex = /^\+628[1-9][0-9]{7,10}$/;
  return regex.test(normalized);
}