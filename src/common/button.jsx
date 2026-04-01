export default function Button({
    children,
    variant = 'solid',
    type = 'button',
    onClick,
    disabled,
}) {
    const base =
        'px-4 py-2 w-full md:w-fit text-md rounded-md font-medium transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
        solid: 'bg-primary text-white hover:bg-primary-dark focus:outline focus:outline-4 focus:outline-blue-500',
        outline:
            'border border-primary text-primary bg-transparent hover:text-white hover:bg-primary-dark focus:outline focus:outline-4 focus:outline-blue-500',
    }

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`${base} ${variants[variant]}`}
        >
            {children}
        </button>
    )
}
