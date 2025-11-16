import api from "./axios";

// get all shifts for a week
export function getShiftsByWeek(startDate, endDate) {
    return api.get("/shifts/week", {
        params: { start_date: startDate, end_date: endDate }
    });
}

export function addShift(data) {
    return api.post("/shifts", data);
}

export function deleteShift(id) {
    return api.delete(`/shifts/${id}`);
}
