import Card from './common/card'
import { ReservationForm } from './reservation/reservationForm'

function App() {
    function onSubmit() {}

    return (
        <div className="flex justify-stretch items-stretch w-full">
            <div className="flex justify-center items-center w-full m-4 md:m-0">
                <Card>
                    <ReservationForm onSubmit={onSubmit} />
                </Card>
            </div>
        </div>
    )
}

export default App
