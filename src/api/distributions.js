import api from "./axios";

export function addDistribution(data){
  return api.post("/distributions", data)
}


