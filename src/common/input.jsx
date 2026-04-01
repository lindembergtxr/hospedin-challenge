export default function Input({
    id,
    name,
    type = 'text',
    placeholder,
    value,
    onChange,
    min,
    max,
    required,
    ariaDescribedBy,
    ariaInvalid,
}) {
    return (
        <input
            id={id}
            name={name}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            min={min}
            max={max}
            required={required}
            aria-describedby={ariaDescribedBy}
            aria-invalid={ariaInvalid}
            aria-required={required}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 transition-colors duration-150 placeholder:text-gray-400 focus:outline-2 focus:border-blue-500 outline-blue-500 aria-invalid:not-focus:border-red-500"
        />
    )
}
