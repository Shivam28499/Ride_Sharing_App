import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8008/api/rides"
});


API.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if(token){
        config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
});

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
//AIzaSyArChkd-VsXveKubQUOVdxc-dvzfII7xDE