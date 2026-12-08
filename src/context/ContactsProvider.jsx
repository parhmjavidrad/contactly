import { useEffect, useReducer, useState } from "react";
import initialContacts from "../data/contacts";
import { loadContacts, saveContacts } from "../data/contactsStorage";
import { ContactsContext } from "./contactsContext";
import contactsReducer from "./contactsReducer";

const colors = ["#8174E8", "#E58AA9", "#45AFA0", "#E6A44D", "#5795D8", "#C27BC5"];

export default function ContactsProvider({ children }) {
  const [contacts, dispatch] = useReducer(contactsReducer, initialContacts, loadContacts);
  const [selectedContacts, setSelectedContacts] = useState([]);

  useEffect(() => {
    saveContacts(contacts);
  }, [contacts]);

  function addContact(data) {
    const contact = {
      ...data,
      id: globalThis.crypto?.randomUUID?.() ?? Date.now(),
      color: colors[Math.floor(Math.random() * colors.length)],
    };

    dispatch({ type: "ADD", contact });
  }

  function editContact(id, data) {
    dispatch({ type: "EDIT", id, data });
  }

  function deleteContacts(ids) {
    dispatch({ type: "DELETE", ids });
    setSelectedContacts((previous) => previous.filter((id) => !ids.includes(id)));
  }

  function toggleContact(id) {
    setSelectedContacts((previous) =>
      previous.includes(id)
        ? previous.filter((selectedId) => selectedId !== id)
        : [...previous, id],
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
      value={{
        contacts,
        selectedContacts,
        addContact,
        editContact,
        deleteContacts,
        toggleContact,
        toggleVisibleContacts,
      }}
    >
      {children}
    </ContactsContext.Provider>
  );
}
