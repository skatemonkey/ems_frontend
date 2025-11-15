<template>
  <div class="staff-page">
    <h1>Staff Management</h1>

    <div class="top-actions">
      <button @click="goCreate">Add Staff</button>
    </div>

    <div class="staff-list">
      <div v-if="loading">Loading...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <table v-else>
        <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>Role</th>
          <th>Actions</th>
        </tr>
        </thead>
        <tbody>
        <tr v-if="staff.length === 0">
          <td colspan="5">No staff yet</td>
        </tr>
        <tr v-for="s in staff" :key="s.id">
          <td>{{ s.id }}</td>
          <td>{{ s.name }}</td>
          <td>{{ s.age }}</td>
          <td>{{ s.role }}</td>
          <td>
            <button @click="goEdit(s.id)">Edit</button>
            <button @click="onDelete(s.id)">Delete</button>
          </td>
        </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getStaffList, deleteStaff } from "../api/staffApi";

const router = useRouter();
const staff = ref([]);
const loading = ref(false);
const error = ref("");

async function loadStaff() {
  try {
    loading.value = true;
    error.value = "";
    const res = await getStaffList();
    staff.value = res.data;
  } catch (e) {
    console.error(e);
    error.value = "Failed to load staff";
  } finally {
    loading.value = false;
  }
}

function goCreate() {
  router.push("/staff/new");
}

function goEdit(id) {
  router.push(`/staff/${id}/edit`);
}

async function onDelete(id) {
  if (!confirm("Delete this staff?")) return;
  try {
    await deleteStaff(id);
    await loadStaff();
  } catch (e) {
    console.error(e);
    error.value = "Failed to delete staff";
  }
}

onMounted(loadStaff);
</script>

<style scoped>
.staff-page {
  max-width: 900px;
  margin: 0 auto;
}

.top-actions {
  margin: 10px 0;
}

button {
  cursor: pointer;
  padding: 6px 10px;
  border: none;
  border-radius: 3px;
  background-color: #2c3e50;
  color: white;
  font-size: 14px;
}

.staff-list {
  background: white;
  padding: 16px;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

th,
td {
  border: 1px solid #ddd;
  padding: 8px;
  font-size: 14px;
}

th {
  background-color: #f3f4f6;
  text-align: left;
}

.error {
  color: red;
  margin-top: 8px;
}
</style>
