export default function contactsReducer(state, action) {
  switch (action.type) {
    case "contact/added":
      return { ...state, contacts: [...state.contacts, action.contact] };

    case "contact/edited":
      return {
        ...state,
        contacts: state.contacts.map((contact) =>
          contact.id === action.id
            ? { ...contact, ...action.data, id: contact.id, color: contact.color }
            : contact,
        ),
      };

    case "contacts/deleted": {
      const ids = new Set(action.ids);
      return {
        contacts: state.contacts.filter((contact) => !ids.has(contact.id)),
        selectedContacts: state.selectedContacts.filter((id) => !ids.has(id)),
      };
    }

    case "selection/toggled": {
      const { id } = action;
      const selectedContacts = state.selectedContacts.includes(id)
        ? state.selectedContacts.filter((selectedId) => selectedId !== id)
        : [...state.selectedContacts, id];

      return { ...state, selectedContacts };
    }

    case "selection/visibleToggled": {
      const { ids } = action;
      const selected = new Set(state.selectedContacts);

      if (ids.every((id) => selected.has(id))) {
        ids.forEach((id) => selected.delete(id));
      } else {
        ids.forEach((id) => selected.add(id));
      }

      return { ...state, selectedContacts: [...selected] };
    }

    default:
      return state;
  }
}
