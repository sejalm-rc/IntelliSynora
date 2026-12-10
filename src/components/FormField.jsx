// Labelled input/select/textarea with an accessible error message.
export default function FormField({ label, name, type = "text", as = "input", options = [], value, onChange, error, required, placeholder }) {
  const common = {
    id: name,
    name,
    value,
    onChange,
    placeholder,
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": error ? `${name}-error` : undefined,
    className: `field ${error ? "field-error" : ""}`,
  };

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">
        {label} {required && <span className="text-red-600" aria-hidden="true">*</span>}
      </label>
      {as === "textarea" && <textarea rows={5} {...common} />}
      {as === "select" && (
        <select {...common}>
          <option value="">Select an option</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      )}
      {as === "input" && <input type={type} {...common} />}
      {error && <p id={`${name}-error`} className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}
