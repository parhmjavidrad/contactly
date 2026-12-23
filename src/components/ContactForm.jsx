import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import contactSchema from "../schemas/contactSchema";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";

function ContactForm({ contact, onSave, onClose }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(contactSchema),

    defaultValues: {
      firstName: contact?.firstName || "",
      lastName: contact?.lastName || "",
      email: contact?.email || "",
      phone: contact?.phone || "",
      company: contact?.company || "",
      category: contact?.category || "کاری",
    },
  });

  const onSubmit = (data) => {
    onSave({
      ...contact,
      ...data,
    });
  };

  return (
    <div className="form-overlay">
      <div className="form-modal">
        <div className="modal-header">
          <div>
            <h2>{contact ? "ویرایش مخاطب" : "افزودن مخاطب جدید"}</h2>
            <p>اطلاعات مخاطب را وارد کنید.</p>
          </div>

          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-grid">
            <FormInput
              label="نام *"
              name="firstName"
              placeholder="نام مخاطب"
              register={register}
              error={errors.firstName}
            />

            <FormInput
              label="نام خانوادگی *"
              name="lastName"
              placeholder="نام خانوادگی"
              register={register}
              error={errors.lastName}
            />

            <FormInput
              label="ایمیل *"
              name="email"
              type="email"
              placeholder="example@gmail.com"
              register={register}
              error={errors.email}
              full
            />

            <FormInput
              label="شماره تماس *"
              name="phone"
              type="tel"
              placeholder="09123456789"
              maxLength={11}
              register={register}
              error={errors.phone}
              full
            />

            <FormInput
              label="نام شرکت"
              name="company"
              placeholder="نام شرکت یا محل فعالیت"
              register={register}
              error={errors.company}
              full
            />

            <FormSelect
              label="گروه مخاطب *"
              name="category"
              options={["کاری", "دوستان", "خانواده"]}
              register={register}
              error={errors.category}
              full
            />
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
