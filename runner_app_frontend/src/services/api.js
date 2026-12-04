import axios from 'axios'

// Configure API communication
const api = axios.create({
    baseURL: '/',
    headers: {
        'Content-Type': 'application/json'
    }
})

export default api