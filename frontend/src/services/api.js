import apiRequest from "../utils/apiRequest";

export const getSummary = () => apiRequest("/dashboard/summary");

export const getStates = () => apiRequest("/dashboard/states");

export const getProjects = () => apiRequest("/dashboard/projects");

export const getMap = () => apiRequest("/dashboard/map");

export const getUploadHistory = () => apiRequest("/datasets/history");