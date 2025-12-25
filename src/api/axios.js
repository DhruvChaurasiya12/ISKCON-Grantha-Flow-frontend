import axios from "axios";

export default axios.create({
  baseURL: "https://iskcon-grantha-flow-backend.onrender.com/api",
  withCredentials: true,
});
