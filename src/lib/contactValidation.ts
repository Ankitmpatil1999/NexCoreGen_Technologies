export const INQUIRY_TYPES = [
  'General Business Inquiry',
  'Software Development Inquiry',
  'CampusOne Demo Request',
  'FitCore Demo Request',
  'AdmissionZen Inquiry',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 - ₹1,50,000',
  '₹1,50,000 - ₹5,00,000',
  '₹5,00,000 - ₹15,00,000',
  '₹15,00,000+ (Enterprise)',
  'To Be Discussed',
] as const;

export interface ContactPayload {
  inquiryType: InquiryType;
  fullName: string;
  email: string;
  phone: string;
  organization?: string;
  service?: string;
  budget?: string;
  description?: string;
  privacyConsent: boolean;
  metadata?: Record<string, string>;
  /** Honeypot field — must remain empty for legitimate users */
  website?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_CHARS_REGEX = /^[+\d\s\-()]+$/;

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length <= 160 && EMAIL_REGEX.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const trimmed = phone.trim();
  if (!PHONE_ALLOWED_CHARS_REGEX.test(trimmed)) return false;
  const digitsOnly = trimmed.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

export function validateContactPayload(
  payload: Partial<ContactPayload>,
  options: { requireServiceAndBudget?: boolean; requireDescription?: boolean; requireOrganization?: boolean } = {}
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!payload.inquiryType || !INQUIRY_TYPES.includes(payload.inquiryType)) {
    errors.inquiryType = 'Please select a valid inquiry type.';
  }

  const fullName = (payload.fullName || '').trim();
  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (fullName.length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  const email = (payload.email || '').trim();
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phone = (payload.phone || '').trim();
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Please enter a valid 10 to 15 digit phone number.';
  }

  if (options.requireOrganization) {
    const org = (payload.organization || '').trim();
    if (org.length < 2) {
      errors.organization = 'Please enter your company, gym, or institution name.';
    }
  }

  if (options.requireServiceAndBudget) {
    if (!(payload.service || '').trim()) {
      errors.service = 'Please select a required service.';
    }
    if (!(payload.budget || '').trim()) {
      errors.budget = 'Please select an estimated budget.';
    }
  }

  if (options.requireDescription) {
    const desc = (payload.description || '').trim();
    if (desc.length < 10) {
      errors.description = 'Please describe your project requirements (at least 10 characters).';
    } else if (desc.length > 3000) {
      errors.description = 'Project description must be 3,000 characters or fewer.';
    }
  }

  if (payload.privacyConsent !== true) {
    errors.privacyConsent = 'Please confirm that you agree to the Privacy Policy before submitting.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
