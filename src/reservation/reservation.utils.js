import { differenceInDays, eachWeekendOfInterval, isBefore, startOfDay } from 'date-fns'
import { generateID } from '../utils/id'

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

export function calculateTarifario(formData) {
    const accommodation = accommodations[formData.accommodationType]

    const checkInDate = formData.checkIn ? new Date(formData.checkIn + 'T00:00:00') : null
    const checkOutDate = formData.checkOut ? new Date(formData.checkOut + 'T00:00:00') : null
    const stayLength = differenceInDays(checkOutDate, checkInDate)

    const weekends = eachWeekendOfInterval({ start: checkInDate, end: checkOutDate })
    const numWeekends = weekends.length
    const extraAdults = Math.max(0, formData.adults - accommodation.capacity)

    const rates = {
        base: {
            label: 'Diárias',
            amount: stayLength * accommodation.rate,
        },
        modifiers: [],
        globalModifiers: [],
    }

    if (numWeekends > 0) {
        rates.modifiers.push({
            id: 'weekendDiscount',
            label: `Desconto de fim de semana (${numWeekends} dias)`,
            isDiscount: true,
            amount: numWeekends * (accommodation.rate * 0.2),
        })
    }

    if (extraAdults > 0) {
        rates.modifiers.push({
            id: 'capacityFee',
            label: `Adultos adicionais (${extraAdults})`,
            isDiscount: false,
            amount: extraAdults * stayLength * 50,
        })
    }

    rates.modifiers.push({
        id: 'cleaningFee',
        label: 'Taxa de Limpeza',
        isDiscount: false,
        amount: accommodation.cleaningFee,
    })

    const subtotal = rates.modifiers.reduce((acc, item) => {
        return acc + (item.isDiscount ? -item.amount : item.amount)
    }, rates.base.amount)

    if (stayLength > 7) {
        rates.globalModifiers.push({
            id: 'stayDiscount',
            label: 'Desconto de longa estadia (10%)',
            percentage: 0.1, // 10%
            isDiscount: true,
            amount: 0.1 * subtotal,
        })
    }

    let total = subtotal

    rates.globalModifiers.forEach((mod) => {
        const modifierValue = subtotal * mod.percentage

        total += mod.isDiscount ? -modifierValue : modifierValue
        mod.calculatedValue = modifierValue
    })

    return {
        ...formData,
        accommodation,
        stayLength,
        rates,
        subtotal,
        id: generateID(),
        total: Math.max(0, total),
    }
}
