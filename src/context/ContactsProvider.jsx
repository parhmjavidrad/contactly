import { useReducer } from "react";
import initialContacts from "../data/contacts";
import { ContactsContext } from "./contactsContext";
import contactsReducer from "./contactsReducer";

const initialState = { contacts: initialContacts, selectedContacts: [] };

export default function ContactsProvider({ children }) {
  const [state, dispatch] = useReducer(contactsReducer, initialState);

  return (
    <ContactsContext.Provider value={{ ...state, dispatch }}>
      {children}
    </ContactsContext.Provider>
  );
}
