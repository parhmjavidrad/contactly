import { useState } from "react";

import { useContacts } from "./context/contactsContext";

import Header from "./components/Header";
import Stats from "./components/Stats";
import SearchBar from "./components/SearchBar";
import ContactForm from "./components/ContactForm";
import Modal from "./components/Modal";
import EmptyState from "./components/EmptyState";
import SideBar from "./components/SideBar";

import "./App.css";
import ContactList from "./components/ContactsList";

const colors = ["#8174E8", "#E58AA9", "#45AFA0", "#E6A44D", "#5795D8", "#C27BC5"];

function App() {
  const { contacts, selectedContacts, dispatch } = useContacts();
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [confirmation, setConfirmation] = useState(null);

  const searchText = search.toLowerCase().trim();
  const filteredContacts = contacts.filter((contact) =>
    [contact.firstName, contact.lastName, contact.email, contact.phone].some(
      (value) => (value ?? "").toLowerCase().includes(searchText),
    ),
  );

  function handleAdd() {
    setEditingContact(null);
    setShowForm(true);
  }

  function handleEdit(contact) {
    setEditingContact(contact);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingContact(null);
  }

  function handleSave(data) {
    setConfirmation({ type: "save", data, id: editingContact?.id });
  }

  function handleDelete(contact) {
    setConfirmation({ type: "single", contact });
  }

  function handleBulkDelete() {
    if (selectedContacts.length === 0) return;
    setConfirmation({ type: "multiple", ids: selectedContacts });
  }

  function confirmAction() {
    if (!confirmation) return;

    if (confirmation.type === "save") {
      if (confirmation.id != null) {
        dispatch({
          type: "contact/edited",
          id: confirmation.id,
          data: confirmation.data,
        });
      } else {
        dispatch({
          type: "contact/added",
          contact: {
            ...confirmation.data,
            id: globalThis.crypto?.randomUUID?.() ?? Date.now(),
            color: colors[Math.floor(Math.random() * colors.length)],
          },
        });
      }
      closeForm();
    } else {
      const ids =
        confirmation.type === "single" ? [confirmation.contact.id] : confirmation.ids;
      dispatch({ type: "contacts/deleted", ids });
      if (ids.includes(editingContact?.id)) closeForm();
    }

    setConfirmation(null);
  }

  let confirmationMessage;
  if (confirmation?.type === "single") {
    const { firstName, lastName } = confirmation.contact;
    confirmationMessage = `آیا از حذف مخاطب ${firstName} ${lastName} مطمئن هستید؟`;
  } else if (confirmation?.type === "multiple") {
    confirmationMessage = `آیا از حذف ${confirmation.ids.length} مخاطب انتخاب‌شده مطمئن هستید؟`;
  } else if (confirmation?.type === "save") {
    confirmationMessage =
      confirmation.id != null
        ? "آیا از ذخیره تغییرات مخاطب اطمینان دارید؟"
        : "آیا اطلاعات مخاطب جدید را تأیید می‌کنید؟";
  }

  return (
    <div className="app-container">
      <SideBar />

      <main className="main-content">
        <Header onAdd={handleAdd} />

        <Stats />

        <section className="contacts-section">
          <div className="section-top">
            <div>
              <h2>لیست مخاطبین</h2>

              <p>{filteredContacts.length} مخاطب پیدا شد</p>
            </div>

            {selectedContacts.length > 0 && (
              <button className="danger-btn" onClick={handleBulkDelete}>
                حذف انتخاب‌شده‌ها ({selectedContacts.length})
              </button>
            )}
          </div>

          <SearchBar search={search} setSearch={setSearch} />

          {filteredContacts.length > 0 ? (
            <ContactList
              contacts={filteredContacts}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <EmptyState search={search} onAdd={handleAdd} />
          )}
        </section>

        <footer className="footer">
          دوره ریکت Botostart
          <span>♥</span>
        </footer>
      </main>


      {showForm && (
        <ContactForm
          key={editingContact?.id ?? "new"}
          contact={editingContact}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      {confirmation && (
        <Modal
          message={confirmationMessage}
          confirmText={
            confirmation.type === "save" ? "بله، تأیید و ذخیره" : "بله، حذف شود"
          }
          onConfirm={confirmAction}
          onCancel={() => setConfirmation(null)}
        />
      )}
    </div>
  );
}

export default App;
