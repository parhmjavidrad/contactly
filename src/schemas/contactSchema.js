import * as yup from "yup";

const contactSchema = yup.object({
  firstName: yup
    .string()
    .trim()
    .required("نام را وارد کنید."),

  lastName: yup
    .string()
    .trim()
    .required("نام خانوادگی را وارد کنید."),

  email: yup
    .string()
    .required("ایمیل را وارد کنید.")
    .email("ایمیل معتبر نیست."),

  phone: yup
    .string()
    .required("شماره تماس را وارد کنید.")
    .matches(/^09[0-9]{9}$/, {
      message: "شماره باید ۱۱ رقم و با 09 شروع شود.",
      excludeEmptyString: true,
    }),

  company: yup.string(),

  category: yup
    .string()
    .required("گروه مخاطب را انتخاب کنید."),
});

export default contactSchema;