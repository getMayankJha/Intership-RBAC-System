import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:4000/api"
});

// Attach token on refresh
const token = localStorage.getItem("token");
if (token) {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export const setToken = (token: string) => {
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};
