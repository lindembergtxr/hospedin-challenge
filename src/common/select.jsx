export default function Select({
    id,
    name,
    value,
    onChange,
    required,
    ariaDescribedBy,
    ariaInvalid,
    children,
}) {
    return (
        <select
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid}
            aria-required={required}
            className="w-full px-3 py-2 text-sm rounded-md border text-gray-900 border-gray-300 transition-colors duration-150 focus:outline-2 focus:border-blue-500 outline-blue-500 aria-invalid:not-focus:border-red-500"
        >
            {children}
        </select>
    )
}
