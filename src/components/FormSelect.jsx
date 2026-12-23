function FormSelect({
  label,
  name,
  options,
  register,
  error,
  full = false,
}) {
  return (
    <div className={`form-group ${full ? "full" : ""}`}>
      <label htmlFor={name}>{label}</label>

      <select id={name} {...register(name)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && (
        <small className="error">{error.message}</small>
      )}
    </div>
  );
}

export default FormSelect;