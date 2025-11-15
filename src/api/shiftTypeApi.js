import api from "./axios";

export function getShiftTypeList() {
    return api.get("/shift-types");
}

export function getShiftTypeById(id) {
    return api.get(`/shift-types/${id}`);
}

export function createShiftType(data) {
    return api.post("/shift-types", data);
}

export function updateShiftType(id, data) {
    return api.put(`/shift-types/${id}`, data);
}

export function deleteShiftType(id) {
    return api.delete(`/shift-types/${id}`);
}
