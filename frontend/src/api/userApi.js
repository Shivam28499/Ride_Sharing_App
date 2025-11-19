import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8008/api/users"
});


API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

export const loginUser = async ({email,password}) => {
    const response = await API.post("/login",{email, password});
    localStorage.setItem("token",response.data.data.user);
    return response.data;
};

export const registerUser = async ({name, email, password,phone}) => {
    const response = await API.post("/register",{
        name,email,password,phone
    });
    return response.data.data.user;
};

export const getUserRides = async () => {
    const response = await API.get("/rides");
    return response;
};

export const requestRide = async ({pickupLocation, dropLocation, pickupLat, pickupLng, dropLat, dropLng}) => {
    const response = await API.post("/request", {
        pickupLocation,
        dropLocation,
        pickupLat,
        pickupLng,
        dropLat,
        dropLng
    });
    return response.data;
}