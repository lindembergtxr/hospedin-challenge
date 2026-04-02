import Button from '../common/button'

export function ReservationSummary({ receipt, reset }) {
    return (
        <>
            <h2 className="font-semibold text-md mb-8">✅ Tarifário caclulado com sucesso!</h2>

            <section>
                <dl className="flex flex-col gap-2">
                    <div className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                        <dt className="text-gray-600 font-semibold flex-1">ID da reserva</dt>
                        <dd className="text-right">{receipt.id}</dd>
                    </div>

                    <div className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                        <dt className="text-gray-600 font-semibold flex-1">Acomodação</dt>
                        <dd className="text-right">{receipt.accommodation.label}</dd>
                    </div>

                    <div className="flex justify-between items-baseline border-b border-gray-100 pb-2">
                        <dt className="text-gray-600 font-semibold flex-1">Número de noites</dt>
                        <dd className="text-right">{receipt.stayLength}</dd>
                    </div>
                </dl>

                <div className="flex justify-between items-baseline">
                    <table className="w-full border-separate border-spacing-y-2 mt-4">
                        <tbody>
                            <tr>
                                <td className="w-full">
                                    {receipt.rates.base.label}
                                    <span className="text-sm text-gray-400 ml-1">
                                        ({receipt.stayLength} × R$ {receipt.accommodation.rate}.00)
                                    </span>
                                </td>
                                <td className="whitespace-nowrap">
                                    R$ {receipt.rates.base.amount}.00
                                </td>
                            </tr>

                            {receipt.rates.modifiers.map((item) => (
                                <tr key={item.id}>
                                    <td className="w-full pl-4">{item.label}</td>
                                    <td
                                        className={`whitespace-nowrap ${item.isDiscount ? 'text-green-700' : 'text-black'}`}
                                    >
                                        R$ {item.amount}.00
                                    </td>
                                </tr>
                            ))}

                            <tr>
                                <td className="w-full font-medium">Subtotal</td>
                                <td className="whitespace-nowrap font-medium">
                                    R$ {receipt.subtotal}.00
                                </td>
                            </tr>

                            {receipt.rates.globalModifiers.map((modifier) => (
                                <tr key={modifier.id}>
                                    <td className="w-full px-4">{modifier.label}</td>
                                    <td
                                        className={`whitespace-nowrap ${modifier.isDiscount ? 'text-green-700' : 'text-black'}`}
                                    >
                                        R$ {modifier.amount}.00
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                        <tfoot>
                            <tr>
                                <td className="w-full py-2 font-bold">Total</td>
                                <td className="whitespace-nowrap py-2 font-bold">
                                    R$ {receipt.total}.00
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </section>

            <footer className="flex justify-center items-center w-full mt-6">
                <Button type="button" variant="outline" onClick={reset}>
                    Fazer novo cálculo
                </Button>
            </footer>
        </>
    )
}
