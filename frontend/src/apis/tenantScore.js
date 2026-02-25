import axios from "axios";

export const getTenancyScores = async (tenantId) => {
    try {
        return await axios.get(import.meta.env.VITE_API_BASE_URL + `/tenancy-scores/tenant/${tenantId}`)
    } catch (err) {
        return err
    }
}


export const addTenancyScore = async (payload) => {
    try {
        return await axios.post(import.meta.env.VITE_API_BASE_URL + `/tenancy-scores`, payload)
    } catch (err) {
        return err
    }
}

export const deleteTenancyScore = async (scoreId) => {
    try {
        return await axios.delete(import.meta.env.VITE_API_BASE_URL + `/tenancy-scores/${scoreId}`)
    } catch (err) {
        return err
    }
}
