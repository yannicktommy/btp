import axios from 'axios';
import {BASE_URL, TOKEN_KEY} from "../../config/app.js";

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

api.interceptors.response.use(
    response => response,
    error => {
        if (error.response.status === 401) {  // ou autre statut indiquant un token invalide
            localStorage.removeItem(TOKEN_KEY);
            delete api.defaults.headers.common['Authorization']
            // Rediriger l'utilisateur vers la page de connexion, par exemple
            // ou gérer le renouvellement du token ici
        }
        return Promise.reject(error);
    }
);

export default api;