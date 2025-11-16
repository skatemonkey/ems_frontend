<template>
  <div class="shift-type-page">
    <h1>班次类型管理</h1>

    <div class="top-actions">
      <button @click="goCreate">新增班次类型</button>
    </div>

    <div class="shift-type-list">
      <div v-if="loading">载入中...</div>
      <div v-else-if="error" class="error">{{ error }}</div>
      <table v-else>
        <thead>
        <tr>
          <th>编号</th>
          <th>名称</th>
          <th>描述</th>
          <th>操作</th>
        </tr>
        </thead>
        <tbody>
        <tr v-if="shiftTypes.length === 0">
          <td colspan="4">暂未新增班次类型</td>
        </tr>
        <tr v-for="t in shiftTypes" :key="t.id">
          <td>{{ t.id }}</td>
          <td>{{ t.name }}</td>
          <td>{{ t.description }}</td>
          <td>
            <button @click="goEdit(t.id)">编辑</button>
            <button @click="onDelete(t.id)">删除</button>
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
import {
  getShiftTypeList,
  deleteShiftType,
} from "../api/shiftTypeApi";

const router = useRouter();
const shiftTypes = ref([]);
const loading = ref(false);
const error = ref("");

async function loadShiftTypes() {
  try {
    loading.value = true;
    error.value = "";
    const res = await getShiftTypeList();
    shiftTypes.value = res.data;
  } catch (e) {
    console.error(e);
    error.value = "Failed to load shift types";
  } finally {
    loading.value = false;
  }
}

function goCreate() {
  router.push("/shift-types/new");
}

function goEdit(id) {
  router.push(`/shift-types/${id}/edit`);
}

async function onDelete(id) {
  if (!confirm("Delete this shift type?")) return;
  try {
    await deleteShiftType(id);
    await loadShiftTypes();
  } catch (e) {
    console.error(e);
    error.value = "Failed to delete shift type";
  }
}

onMounted(loadShiftTypes);
</script>

<style scoped>
.shift-type-page {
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

.shift-type-list {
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
