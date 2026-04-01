import { useState } from 'react'

import Card from './common/card'
import { ReservationForm } from './reservation/reservationForm'
import { calculateTarifario } from './reservation/reservation.utils'
import { ReservationSummary } from './reservation/reservationSummary'

function App() {
    const [receipt, setReceipt] = useState(undefined)

    function onSubmit(formData) {
        setReceipt(calculateTarifario(formData))
    }

    function resetForm() {
        setReceipt(undefined)
    }

    return (
        <div className="flex justify-stretch items-stretch w-full">
            <div className="flex justify-center items-center w-full m-4 md:m-0">
                <Card>
                    {receipt ? (
                        <ReservationSummary receipt={receipt} reset={resetForm} />
                    ) : (
                        <ReservationForm onSubmit={onSubmit} />
                    )}
                </Card>
            </div>
        </div>
    )
}

export default App
