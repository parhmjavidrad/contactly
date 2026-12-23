function FormInput({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  full = false,
  maxLength,
}) {
  return (
    <div className={`form-group ${full ? "full" : ""}`}>
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        {...register(name)}
      />

      {error && (
        <small className="error">{error.message}</small>
      )}
    </div>
  );
}

export default FormInput;