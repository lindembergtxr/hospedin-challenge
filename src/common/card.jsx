export default function Card({ children }) {
    return (
        <div className="bg-white rounded-md px-4 md:px-8 pt-8 pb-8 md:pb-12 h-fit shadow-md w-full max-w-xl">
            {children}
        </div>
    )
}
