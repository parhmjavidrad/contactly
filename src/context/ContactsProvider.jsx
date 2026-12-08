import { useEffect, useState } from "react";
import initialContacts from "../data/contacts";
import { loadContacts, saveContacts } from "../data/contactsStorage";
import { ContactsContext } from "./contactsContext";

export default function ContactsProvider({ children }) {
  const [contacts, setContacts] = useState(() => loadContacts(initialContacts));
  const [selectedContacts, setSelectedContacts] = useState([]);

  useEffect(() => {
    saveContacts(contacts);
  }, [contacts]);

  function addContact(contact) {
    setContacts((previous) => [...previous, contact]);
  }

  function editContact(id, data) {
    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === id ? { ...contact, ...data, id, color: contact.color } : contact,
      ),
    );
  }

  function deleteContacts(ids) {
    setContacts((previous) => previous.filter((contact) => !ids.includes(contact.id)));
    setSelectedContacts((previous) => previous.filter((id) => !ids.includes(id)));
  }

  function toggleContact(id) {
    setSelectedContacts((previous) =>
      previous.includes(id) ? previous.filter((selectedId) => selectedId !== id) : [...previous, id],
    );
  }

  function toggleVisibleContacts(ids) {
    setSelectedContacts((previous) => {
      if (ids.every((id) => previous.includes(id))) {
        return previous.filter((id) => !ids.includes(id));
      }

      return [...previous, ...ids.filter((id) => !previous.includes(id))];
    });
  }

  return (
    <ContactsContext.Provider
      value={{ contacts, selectedContacts, addContact, editContact, deleteContacts, toggleContact, toggleVisibleContacts }}
    >
      {children}
    </ContactsContext.Provider>
  );
}
