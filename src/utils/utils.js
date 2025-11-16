// src/utils/dateUtils.js

export function getWeekStart(date) {
    const d = new Date(date);
    const day = d.getDay();
    const diffToMonday = (day + 6) % 7;
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - diffToMonday);
    return d;
}

export function goPrevWeek(weekStartRef) {
    const d = new Date(weekStartRef.value);
    d.setDate(d.getDate() - 7);
    weekStartRef.value = getWeekStart(d);
}

export function goNextWeek(weekStartRef) {
    const d = new Date(weekStartRef.value);
    d.setDate(d.getDate() + 7);
    weekStartRef.value = getWeekStart(d);
}

export function formatDate(date) {
    return new Date(date).toISOString().slice(0, 10);
}
