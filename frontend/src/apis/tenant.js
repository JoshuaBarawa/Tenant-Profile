import axios from "axios";


export const getTenantProfile = async (tenantId) => {
    try {
        return await axios.get(import.meta.env.VITE_API_BASE_URL + `/tenants/${tenantId}`)
    } catch (err) {
        return err
    }
}

export const getAllTenants = async () => {
    try {
        return await axios.get(import.meta.env.VITE_API_BASE_URL + `/tenants`)
    } catch (err) {
        return err
    }
}
