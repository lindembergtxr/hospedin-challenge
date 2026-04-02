import { useState } from 'react'

import { validateForm } from './reservation.utils'

export function useReservationForm(onSubmit) {
    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})

    const [checkIn, setCheckIn] = useState('')
    const [checkOut, setCheckOut] = useState('')
    const [accommodationType, setAccommodationType] = useState('')
    const [adults, setAdults] = useState(1)

    function handleSubmit(e) {
        e.preventDefault()

        const formData = Object.fromEntries(new FormData(e.target))

        const newErrors = validateForm(formData)

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setErrors({})
        setLoading(true)

        setTimeout(() => {
            setLoading(false)
            onSubmit?.(formData)
        }, 1200)
    }

    return {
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
    }
}
