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

    if (!data.accommodationType) errors.accommodationType = MESSAGES.REQUIRED

    if (!data.adults || data.adults < 1) errors.adults = MESSAGES.MIN_ADULTS

    const checkInDate = data.checkIn ? new Date(data.checkIn) : null
    const checkOutDate = data.checkOut ? new Date(data.checkOut) : null

    if (!checkInDate) {
        errors.checkIn = MESSAGES.REQUIRED
    } else if (isBefore(checkInDate, today)) {
        errors.checkIn = MESSAGES.PAST_DATE
    }

    if (!checkOutDate) {
        errors.checkOut = MESSAGES.REQUIRED
    } else if (isBefore(checkOutDate, today)) {
        errors.checkOut = MESSAGES.PAST_DATE
    }

    if (checkInDate && checkOutDate && !errors.checkIn && !errors.checkOut) {
        if (checkOutDate <= checkInDate) {
            errors.checkOut = MESSAGES.INVALID_RANGE
        } else {
            const accommodation = accommodations[data.accommodationType]
            const numOfNights = differenceInDays(checkOutDate, checkInDate)

            if (accommodation && numOfNights < accommodation.minStay) {
                errors.checkOut = MESSAGES.minStay(accommodation.minStay)
            }
        }
    }

    return newErrors
}
