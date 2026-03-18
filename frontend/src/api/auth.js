import api from "./api.js";
import {TOKEN_KEY} from "../../config/app.js";

export const login = async ({email, password}) => {
    try {
        const response = await api.post('/login', {
            email,
            password
        });
        const { token } = response.data;
        // Stocker le token JWT dans le localStorage (optionnel, pour persistance entre les sessions)
        localStorage.setItem(TOKEN_KEY, token)

        // Configurer le token comme en-tête d'autorisation par défaut pour toutes les requêtes
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`

        return token
    } catch (error) {
        console.error('Login Error:', error)
        throw error
    }
}


export const Codelogin = async ({code }) => {
    try {
        const response = await api.post('/users/check_email', {
          code
        });
     
        return response.code
    } catch (error) {
        console.error('Login Error:', error)
        throw error
    }
}