export default function FormField({ name, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      <small className="error" id={`${name}-error`}>
        {error || ""}
      </small>
    </div>
  );
}
