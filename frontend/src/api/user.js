import api from "./api.js";
import {addFile} from "./file.js";

export const getCurrent = async () => {
    try {
        const response = await api.get('/users/me');
        return response.data
    } catch (error) {
        return Promise.reject(error)
    }
}

const addUser = async ({user, profile}) => {
    try {
        let newUser = {...user}
        let profilePath = ''
        if (profile) {
            const {id, filename, path} = await addFile(profile)
            profilePath = `${path}${filename}`
            newUser = {...newUser, profile: id}
        }


        const response = await api.post('/users/add', newUser)

        return {...response.data, path: profilePath}

    } catch (error) {
        return Promise.reject(error)
    }
}

export const register = async ({user, profile} = null) => {
    return await addUser({user, profile})
}




export const getUsers = async (page = 1) => {
    try {
      
        const response = await api.get(`/users?page=${page}`)

        const {totalItems, totalPages, currentPage, itemPerPage, items, previousPage = null, nextPage = null} = response.data

        return {totalItems, totalPages, currentPage, itemPerPage, items, previousPage, nextPage}

    } catch (error) {
        return Promise.reject(error)
    }
}



export const deleteUser = async (id) => {
    try {
      const response = await api.delete(`/users/${id}`);
      return response.data; // Renvoie la réponse de l'API si la suppression est réussie
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur:", error);
      return null; // En cas d'erreur, retourne null
    }
  }