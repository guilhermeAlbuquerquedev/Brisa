import axios from "axios";
//b7acc4e5f61d57d5fc620dabf4b93572

const api = axios.create({
    baseURL: 'https://api.openweathermap.org/data/2.5/'
})

export default api