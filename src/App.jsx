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
  const { contacts, selectedContacts, addContact, editContact, deleteContacts } = useContacts();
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
    setConfirmation({
      message: editingContact ? "تغییرات مخاطب ذخیره شود؟" : "مخاطب جدید ذخیره شود؟",
      buttonText: "تأیید و ذخیره",
      onConfirm: () => {
        if (editingContact) {
          editContact(editingContact.id, data);
        } else {
          addContact({
            ...data,
            id: globalThis.crypto?.randomUUID?.() ?? Date.now(),
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
        closeForm();
      },
    });
  }

  function askToDelete(ids, message) {
    setConfirmation({
      message,
      buttonText: "حذف شود",
      onConfirm: () => {
        deleteContacts(ids);
        if (ids.includes(editingContact?.id)) closeForm();
      },
    });
  }

  function handleDelete(contact) {
    askToDelete([contact.id], `مخاطب ${contact.firstName} ${contact.lastName} حذف شود؟`);
  }

  function handleBulkDelete() {
    askToDelete(selectedContacts, `${selectedContacts.length} مخاطب انتخاب‌شده حذف شوند؟`);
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
          message={confirmation.message}
          confirmText={confirmation.buttonText}
          onConfirm={() => {
            confirmation.onConfirm();
            setConfirmation(null);
          }}
          onCancel={() => setConfirmation(null)}
        />
      )}
    </div>
  );
}

export default App;
