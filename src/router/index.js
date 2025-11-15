import { createRouter, createWebHistory } from "vue-router";

import DashboardPage from "../pages/DashboardPage.vue";
import StaffPage from "../pages/StaffPage.vue";
import StaffFormPage from "../pages/StaffFormPage.vue";
import ShiftTypePage from "../pages/ShiftTypePage.vue";
import ShiftTypeFormPage from "../pages/ShiftTypeFormPage.vue";
import ShiftPage from "@/pages/ShiftPage.vue";

const routes = [
    { path: "/", component: DashboardPage },
    { path: "/staff", component: StaffPage },
    { path: "/staff/new", component: StaffFormPage },
    { path: "/staff/:id/edit", component: StaffFormPage },

    { path: "/shift-types", component: ShiftTypePage },
    { path: "/shift-types/new", component: ShiftTypeFormPage },
    { path: "/shift-types/:id/edit", component: ShiftTypeFormPage },

    { path: "/shift", component: ShiftPage },
];


const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
