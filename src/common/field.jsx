import { useState } from 'react'

function getLabelColor(focused, error) {
    if (error) return 'text-red-500'
    if (focused) return 'text-blue-500'
    return 'text-black'
}

export default function Field({ label, htmlFor, error, children }) {
    const [focused, setFocused] = useState(false)

    return (
        <div
            className="group flex flex-col gap-1"
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
        >
            <label
                htmlFor={htmlFor}
                className={`font-semibold text-sm ${getLabelColor(focused, error)}`}
            >
                {label}
            </label>

            {children}

            <div className="flex flex-row" style={{ minHeight: '1.25rem' }}>
                {error && (
                    <span
                        id={`${htmlFor}-error`}
                        className="block leading-4 text-xs text-red-500"
                        role="alert"
                    >
                        {error}
                    </span>
                )}
            </div>
        </div>
    )
}
