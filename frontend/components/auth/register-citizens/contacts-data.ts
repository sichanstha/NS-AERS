export type Contact = {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  isPrimary: boolean;
};

export type ContactField = "name" | "relationship" | "phone";
export type ContactErrors = Record<string, Partial<Record<ContactField, string>>>;

export const MAX_CONTACTS = 5;

export const RELATIONSHIPS = [
  "Spouse",
  "Parent",
  "Child",
  "Sibling",
  "Relative",
  "Friend",
  "Colleague",
  "Other",
];

export function newContact(isPrimary = false): Contact {
  return {
    id: Math.random().toString(36).slice(2, 10),
    name: "",
    relationship: "",
    phone: "",
    isPrimary,
  };
}

const PHONE_RE = /^9[78]\d{8}$/;

/** returns errors keyed by contact id. Empty object = valid */
export function validateContacts(contacts: Contact[], ownPhone: string): ContactErrors {
  const errors: ContactErrors = {};
  const seen = new Map<string, string>(); // phone -> first contact id

  for (const c of contacts) {
    const e: ContactErrors[string] = {};
    const phone = c.phone.replace(/\D/g, "");

    if (c.name.trim().length < 3) e.name = "Enter the contact's full name.";
    if (!c.relationship) e.relationship = "Select a relationship.";

    if (!PHONE_RE.test(phone)) {
      e.phone = "Enter a 10-digit mobile number starting with 97 or 98.";
    } else if (phone === ownPhone.replace(/\D/g, "")) {
      e.phone = "Use a different number than your own.";
    } else if (seen.has(phone)) {
      e.phone = "This number is already used for another contact.";
    } else {
      seen.set(phone, c.id);
    }

    if (Object.keys(e).length > 0) errors[c.id] = e;
  }

  return errors;
}