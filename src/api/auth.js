import api from "./axios";

export function login(data){
  return api.post("/auth/login", data);
}

export function fetchUser(){
  return api.get("/auth/me");
}

export function register(data){
  return api.post("/auth/register", data);
}

export function logout() {
  return api.get("/auth/logout");
}