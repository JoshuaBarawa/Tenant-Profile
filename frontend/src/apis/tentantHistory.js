import axios from "axios";

export const getRentalHistory = async (tenantId) => {
    try {
        return await axios.get(import.meta.env.VITE_API_BASE_URL + `/rental-history?tenant_id=${tenantId}`)
    } catch (err) {
        return err
    }
}


export const getRentalRecord = async (rentalId) => {
    try {
        return await axios.get(import.meta.env.VITE_API_BASE_URL + `/rental-history/${rentalId}`)
    } catch (err) {
        return err
    }
}


export const addRentalRecord = async (payload) => {
    try {
        return await axios.post(import.meta.env.VITE_API_BASE_URL + `/rental-history`, payload)
    } catch (err) {
        return err
    }
}


export const updateRentalStatus = async (rentalId, status, leaseEnd) => {
    try {
        return await axios.patch(import.meta.env.VITE_API_BASE_URL + `/rental-history/${rentalId}/status`, { status, lease_end: leaseEnd })
    } catch (err) {
        return err
    }
}
