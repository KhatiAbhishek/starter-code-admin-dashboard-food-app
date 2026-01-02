import axios from "axios";

const api = axios.create({
  baseURL: "https://nonprudential-unsolitary-dayle.ngrok-free.dev",
});

export default api;
