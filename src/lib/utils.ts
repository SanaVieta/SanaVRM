export { cn } from "cn";

const E164_MAX_DIGITS = 15;

/**
 * Normalizes common CRM / CSV phone values to E.164 (`+` + country code + number)
 * for Shopify Admin API. Returns `null` when the value cannot be normalized so
 * callers can omit `phone` instead of failing the request.
 */
export function formatE164(phone: string | null | undefined): string | null {
  if (phone == null) return null;
  const trimmed = phone.trim();
  if (!trimmed) return null;

  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return null;

  let e164: string;
  if (hasPlus) {
    e164 = `+${digits}`;
  } else if (digits.length === 10) {
    e164 = `+1${digits}`;
  } else if (digits.length === 11 && digits.startsWith("1")) {
    e164 = `+${digits}`;
  } else if (digits.length >= 8 && digits.length <= E164_MAX_DIGITS) {
    e164 = `+${digits}`;
  } else {
    return null;
  }

  const digitCount = e164.length - 1;
  if (digitCount < 8 || digitCount > E164_MAX_DIGITS) {
    return null;
  }

  return e164;
}
