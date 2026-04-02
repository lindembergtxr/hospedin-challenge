import Field from '../common/field'
import Button from '../common/button'
import Input from '../common/input'
import Select from '../common/select'
import { getTodayString } from '../utils/dates'

import { useReservationForm } from './reservation.hooks'
import { accommodations } from './reservation.utils'

export function ReservationForm({ onSubmit }) {
    const {
        checkIn,
        setCheckIn,
        checkOut,
        setCheckOut,
        accommodationType,
        setAccommodationType,
        adults,
        setAdults,
        errors,
        loading,
        handleSubmit,
    } = useReservationForm(onSubmit)

    return (
        <form onSubmit={handleSubmit} noValidate>
            <header className="flex justify-center w-full mb-10">
                <h2 className="font-bold text-center text-xl uppercase text-primary-dark">
                    Calculadora de tarifário
                </h2>
            </header>

            <Field label="Acomodação" htmlFor="accommodation-type" error={errors.accommodationType}>
                <Select
                    id="accommodation-type"
                    name="accommodationType"
                    required
                    ariaDescribedBy={
                        errors.accommodationType ? 'accommodation-type-error' : undefined
                    }
                    ariaInvalid={!!errors.accommodationType}
                    value={accommodationType}
                    onChange={(evt) => setAccommodationType(evt.target.value)}
                >
                    <option value="" disabled>
                        Escolha uma acomodação
                    </option>

                    {Object.values(accommodations).map((accommodation) => (
                        <option key={accommodation.id} value={accommodation.id}>
                            {accommodation.label}
                        </option>
                    ))}
                </Select>
            </Field>

            <Field label="Check-in" htmlFor="check-in" error={errors.checkIn}>
                <Input
                    id="check-in"
                    type="date"
                    name="checkIn"
                    required
                    ariaDescribedBy={errors.checkIn ? 'check-in-error' : undefined}
                    ariaInvalid={!!errors.checkIn}
                    min={getTodayString()}
                    value={checkIn}
                    onChange={(evt) => setCheckIn(evt.target.value)}
                />
            </Field>

            <Field label="Check-out" htmlFor="check-out" error={errors.checkOut}>
                <Input
                    id="check-out"
                    type="date"
                    name="checkOut"
                    required
                    ariaDescribedBy={errors.checkOut ? 'check-out-error' : undefined}
                    ariaInvalid={!!errors.checkOut}
                    min={getTodayString()}
                    value={checkOut}
                    onChange={(evt) => setCheckOut(evt.target.value)}
                />
            </Field>

            <Field label="Número de adultos" htmlFor="adults" error={errors.adults}>
                <Input
                    id="adults"
                    type="number"
                    name="adults"
                    placeholder="Escolha o número de adultos"
                    min="1"
                    defaultValue="1"
                    required
                    ariaInvalid={!!errors.adults}
                    value={adults}
                    onChange={(evt) => setAdults(evt.target.value)}
                />
            </Field>

            <footer className="flex justify-center items-center w-full mt-6">
                <Button type="submit" disabled={loading}>
                    {loading ? 'Calculando...' : 'Calcular valor da estadia'}
                </Button>
            </footer>
        </form>
    )
}
