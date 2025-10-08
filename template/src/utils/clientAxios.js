import axios from "axios";


export const clientAxios = axios.create({
    baseURL: "https://api.example.com",
});