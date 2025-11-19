import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8008/api/drivers"
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginDriver = async ({phone, password}) => {
    const response = await API.post("/login",{phone, password});
    localStorage.setItem("token",response.data.data.user);
    return response.data;
};

export const registerDriver = async ({name, phone, password, carNumber}) =>{
    const response = await API.post("/register",{
        name,
        phone,
        password,
        carNumber
    })
    return response.data.data;
}

export const getDriverRides = async () => {
    const response = await API.get("/rides");
    return response.data.data;
};

export const goOnline = async () => {
    const response = await API.patch("/online");
    return response.data.data;
};

export const goOffline = async () => {
    const response = await API.patch("/offline");
    return response.data.data;
};