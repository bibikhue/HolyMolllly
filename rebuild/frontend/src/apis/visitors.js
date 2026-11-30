import { publicApi } from "./request.js";

// 로그인 없이 조회하는 관광지 목록 API 샘플
export function getAttractions(params) {
  return publicApi.get("/visitors/attractions", { params });
}

export function getAccommodations(params, signal) {
  return publicApi.get("/visitors/stays", { params, signal });
}

export function getBusStops(params, signal) {
  return publicApi.get("/visitors/bus-stops", { params, signal });
}

export function getTouristAttractions(params, signal) {
  return publicApi.get("/visitors/map/attractions", { params, signal });
}

export function getExperientialAttractions(params, signal) {
  return publicApi.get("/visitors/map/experiences", { params, signal });
}

export function getTouristInformationCenters(params, signal) {
  return publicApi.get("/visitors/map/tourist-information-centers", { params, signal });
}
