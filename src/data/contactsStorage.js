const storageKey = "contactly.contacts.v1";

const contactFields = ["lastName", "email", "phone", "company", "category", "color"];

function isContact(contact) {
  return (
    contact !== null &&
    typeof contact === "object" &&
    (typeof contact.id === "string" || typeof contact.id === "number") &&
    typeof contact.firstName === "string" &&
    contactFields.every((field) => contact[field] == null || typeof contact[field] === "string")
  );
}

export function loadContacts(fallback) {
  try {
    const saved = globalThis.localStorage.getItem(storageKey);
    if (saved === null) return fallback;

    const contacts = JSON.parse(saved);
    return Array.isArray(contacts) && contacts.every(isContact) ? contacts : fallback;
  } catch {
    return fallback;
  }
}

export function saveContacts(contacts) {
  try {
    globalThis.localStorage.setItem(storageKey, JSON.stringify(contacts));
  } catch (error) {
    console.warn("ذخیرهٔ مخاطبان در مرورگر ممکن نبود.", error);
  }
}
