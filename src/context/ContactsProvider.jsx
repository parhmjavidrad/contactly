import { useEffect, useReducer } from "react";
import initialContacts from "../data/contacts";
import { loadContacts, saveContacts } from "../data/contactsStorage";
import { ContactsContext } from "./contactsContext";
import contactsReducer from "./contactsReducer";

function initializeContacts() {
  return { contacts: loadContacts(initialContacts), selectedContacts: [] };
}

export default function ContactsProvider({ children }) {
  const [{ contacts, selectedContacts }, dispatch] = useReducer(
    contactsReducer,
    undefined,
    initializeContacts,
  );

  useEffect(() => {
    saveContacts(contacts);
  }, [contacts]);

  return (
    <ContactsContext.Provider value={{ contacts, selectedContacts, dispatch }}>
      {children}
    </ContactsContext.Provider>
  );
}
