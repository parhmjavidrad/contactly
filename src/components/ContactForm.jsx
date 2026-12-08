import { useState } from "react";

function ContactForm({ contact, onSave, onClose }) {
  const [formData, setFormData] = useState({
    firstName: contact?.firstName || "",
    lastName: contact?.lastName || "",
    email: contact?.email || "",
    phone: contact?.phone || "",
    company: contact?.company || "",
    category: contact?.category || "کاری",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    const nextValue = name === "phone"
      ? value.replace(/[۰-۹٠-٩]/g, (digit) =>
          String("۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩".indexOf(digit) % 10),
        )
      : value;

    setFormData((previous) => ({ ...previous, [name]: nextValue }));

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validate = () => {
    const newErrors = {};

    if (formData.firstName.trim() === "") {
      newErrors.firstName = "نام را وارد کنید.";
    }

    if (formData.lastName.trim() === "") {
      newErrors.lastName = "نام خانوادگی را وارد کنید.";
    }

    if (formData.email.trim() === "") {
      newErrors.email = "ایمیل را وارد کنید.";
    } else if (!formData.email.includes("@") || !formData.email.includes(".")) {
      newErrors.email = "ایمیل معتبر نیست.";
    }

    const phone = formData.phone.trim();

    if (phone === "") {
      newErrors.phone = "شماره تماس را وارد کنید.";
    } else if (!/^09[0-9]{9}$/.test(phone)) {
      newErrors.phone = "شماره باید ۱۱ رقم و با 09 شروع شود.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      onSave({
        ...contact,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        company: formData.company.trim(),
        category: formData.category,
      });
    }
  };

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="modal-header">
          <div>
            <h2>{contact ? "ویرایش مخاطب" : "افزودن مخاطب جدید"}</h2>
            <p>اطلاعات مخاطب را وارد کنید.</p>
          </div>

          <button type="button" className="close-btn" aria-label="بستن فرم" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="contact-firstName">نام *</label>
              <input
                id="contact-firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="نام مخاطب"
              />
              {errors.firstName && (
                <small className="error">{errors.firstName}</small>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="contact-lastName">نام خانوادگی *</label>
              <input
                id="contact-lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="نام خانوادگی"
              />
              {errors.lastName && (
                <small className="error">{errors.lastName}</small>
              )}
            </div>

            <div className="form-group full">
              <label htmlFor="contact-email">ایمیل *</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
              />
              {errors.email && <small className="error">{errors.email}</small>}
            </div>

            <div className="form-group full">
              <label htmlFor="contact-phone">شماره تماس *</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                placeholder="09123456789"
                maxLength="11"
              />
              {errors.phone && <small className="error">{errors.phone}</small>}
            </div>

            <div className="form-group full">
              <label htmlFor="contact-company">نام شرکت</label>
              <input
                id="contact-company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="نام شرکت یا محل فعالیت"
              />
            </div>

            <div className="form-group full">
              <label htmlFor="contact-category">گروه مخاطب *</label>
              <select
                id="contact-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="کاری">کاری</option>
                <option value="دوستان">دوستان</option>
                <option value="خانواده">خانواده</option>
              </select>
              {errors.category && (
                <small className="error">{errors.category}</small>
              )}
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              انصراف
            </button>

            <button type="submit" className="primary-btn">
              {contact ? "ذخیره تغییرات" : "افزودن مخاطب"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
