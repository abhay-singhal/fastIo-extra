/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

export type EstimateCurrency = "USD" | "INR";

/** Indicative project estimate attached to a contact enquiry. */
export interface ProjectEstimate {
  services: string[];
  complexity: string;
  urgency: string;
  currency: EstimateCurrency;
  budget: string;
  timeline: string;
  team: string;
  budgetFit: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  company?: string;
  message: string;
  estimate?: ProjectEstimate;
}

export interface ContactResponse {
  ok: boolean;
  error?: string;
}
