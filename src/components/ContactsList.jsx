import ContactItem from "./ContactItem";
import { useContacts } from "../context/contactsContext";

function ContactList({ contacts, onEdit, onDelete }) {
  const { selectedContacts, dispatch } = useContacts();
  const visibleIds = contacts.map((contact) => contact.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedContacts.includes(id));

  const selectAll = () => dispatch({ type: "selection/visibleToggled", ids: visibleIds });
  const handleSelect = (id) => dispatch({ type: "selection/toggled", id });

  return (
    <div className="contact-list">
      <div className="list-header">
        <div className="contact-info">
          <input
            type="checkbox"
            aria-label="انتخاب همهٔ مخاطبین قابل مشاهده"
            checked={allVisibleSelected}
            onChange={selectAll}
          />
          <strong>نام مخاطب</strong>
        </div>

        <strong>ایمیل</strong>
        <strong>شماره تماس</strong>
        <strong>گروه</strong>
        <strong>عملیات</strong>
      </div>

      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          isSelected={selectedContacts.includes(contact.id)}
          onSelect={handleSelect}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default ContactList;
