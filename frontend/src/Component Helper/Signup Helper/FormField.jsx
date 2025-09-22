export default function FormField({
    label,
    name,
    type = "text",
    value,
    onChange,
    error,
    options,
    accept,
    isEmpty
}) {
    return (
        <div className="form-group">
            <label htmlFor={name}>
                {label} <span className="required">*</span>
            </label>

            {/* handle input types properly */}
            {type === "select" ? (
                <select id={name} name={name} value={value} onChange={onChange} disabled={isEmpty}>
                    <option value="">Select your role</option>
                    {options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            ) : type === "file" ? (
                <div className="file-input-wrapper">
                    <div className="file-input">
                        <div className="file-icon">📁</div>
                        <div className="file-text">Click to select a file or drag and drop</div>
                        <input
                            type="file"
                            id={name}
                            name={name}
                            onChange={onChange}
                            accept={accept}
                        />
                    </div>
                </div>
            ) : (
                <input
                    type={type}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                />
            )}

            {error && <div className="error-message">{error}</div>}
        </div>
    );
}
