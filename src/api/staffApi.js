// src/api/staffApi.js
import api from "./axios";

export function getStaffList() {
    return api.get("/staff");
}

export function getStaffById(id) {
    return api.get(`/staff/${id}`);
}

export function createStaff(data) {
    return api.post("/staff", data);
}

export function updateStaff(id, data) {
    return api.put(`/staff/${id}`, data);
}

export function deleteStaff(id) {
    return api.delete(`/staff/${id}`);
}
