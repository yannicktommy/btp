import api from "./api.js";

export const addFile = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
        const response = await api.post('/files/add', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
        return response.data
    } catch (error) {
        console.error('Adding file Error:', error)
        throw error
    }
}