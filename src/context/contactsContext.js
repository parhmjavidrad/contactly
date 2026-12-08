import { createContext, useContext } from "react";

export const ContactsContext = createContext(null);

export function useContacts() {
  const context = useContext(ContactsContext);

  if (context === null) {
    throw new Error("useContacts must be used inside ContactsProvider");
  }

  return context;
}
