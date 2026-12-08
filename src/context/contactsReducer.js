// خروجی هر اکشن، آرایهٔ جدید مخاطبان است.
export default function contactsReducer(contacts, action) {
  switch (action.type) {
    case "ADD":
      return [...contacts, action.contact];

    case "EDIT":
      return contacts.map((contact) =>
        contact.id === action.id
          ? { ...contact, ...action.data, id: contact.id, color: contact.color }
          : contact,
      );

    case "DELETE":
      return contacts.filter((contact) => !action.ids.includes(contact.id));

    default:
      return contacts;
  }
}
