import { differenceInDays, isBefore, startOfDay } from 'date-fns'

export const accommodations = {
    gardenSuite: {
        id: 'gardenSuite',
        label: 'Suíte Jardim',
        rate: 300.0,
        minStay: 2,
        capacity: 2,
        cleaningFee: 80.0,
    },
    familyChalet: {
        id: 'familyChalet',
        label: 'Chalé Família',
        rate: 450.0,
        minStay: 2,
        capacity: 4,
        cleaningFee: 100.0,
    },
}

const MESSAGES = {
    REQUIRED: 'Campo obrigatório',
    PAST_DATE: (field) => `${field} não pode ser no passado`,
    INVALID_RANGE: 'Check-out deve ser maior que check-in',
    minStay: (days) => `Estadia mínima de ${days} dia${days === 1 ? '' : 's'}`,
    MIN_ADULTS: 'Escolha pelo menos um adulto',
}

export function validateForm(data) {
    const newErrors = {}
    const today = startOfDay(new Date())

    if (!data.accommodationType) newErrors.accommodationType = MESSAGES.REQUIRED

    if (!data.adults || data.adults < 1) newErrors.adults = MESSAGES.MIN_ADULTS

    const checkInDate = data.checkIn ? new Date(data.checkIn + 'T00:00:00') : null
    const checkOutDate = data.checkOut ? new Date(data.checkOut + 'T00:00:00') : null

    if (!checkInDate) {
        newErrors.checkIn = MESSAGES.REQUIRED
    } else if (isBefore(checkInDate, today)) {
        newErrors.checkIn = MESSAGES.PAST_DATE('Check-in')
    }

    if (!checkOutDate) {
        newErrors.checkOut = MESSAGES.REQUIRED
    } else if (isBefore(checkOutDate, today)) {
        newErrors.checkOut = MESSAGES.PAST_DATE('Check-out')
    }

    if (checkInDate && checkOutDate && !newErrors.checkIn && !newErrors.checkOut) {
        if (checkOutDate <= checkInDate) {
            newErrors.checkOut = MESSAGES.INVALID_RANGE
        } else {
            const accommodation = accommodations[data.accommodationType]
            const numOfNights = differenceInDays(checkOutDate, checkInDate)

            if (accommodation && numOfNights < accommodation.minStay) {
                newErrors.checkOut = MESSAGES.minStay(accommodation.minStay)
            }
        }
    }

    return newErrors
}
