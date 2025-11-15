<template>
  <div class="staff-form-page">
    <h1>{{ isEdit ? "Edit Staff" : "Add Staff" }}</h1>

    <form @submit.prevent="onSubmit" class="staff-form">
      <div class="form-row">
        <label>Name</label>
        <input v-model="form.name" required />
      </div>

      <div class="form-row">
        <label>Age</label>
        <input v-model.number="form.age" type="number" min="0" />
      </div>

      <div class="form-row">
        <label>Role</label>
        <input v-model="form.role" />
      </div>

      <div class="form-actions">
        <button type="submit">
          {{ isEdit ? "Update" : "Create" }}
        </button>
        <button type="button" @click="goBack">Cancel</button>
      </div>

      <div v-if="error" class="error">{{ error }}</div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  createStaff,
  updateStaff,
  getStaffById,
} from "../api/staffApi";

const route = useRoute();
const router = useRouter();

const isEdit = ref(false);
const error = ref("");

const form = ref({
  name: "",
  age: null,
  role: "",
});

onMounted(async () => {
  const id = route.params.id;
  if (id) {
    isEdit.value = true;
    try {
      const res = await getStaffById(id);
      form.value = {
        name: res.data.name,
        age: res.data.age,
        role: res.data.role,
      };
    } catch (e) {
      console.error(e);
      error.value = "Failed to load staff";
    }
  }
});

async function onSubmit() {
  try {
    error.value = "";
    const id = route.params.id;

    if (isEdit.value && id) {
      await updateStaff(id, form.value);
    } else {
      await createStaff(form.value);
    }

    router.push("/staff");
  } catch (e) {
    console.error(e);
    error.value = "Failed to save staff";
  }
}

function goBack() {
  router.push("/staff");
}
</script>

<style scoped>
.staff-form-page {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 16px;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.staff-form {
  margin-top: 10px;
}

.form-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
}

.form-row label {
  font-size: 14px;
  margin-bottom: 4px;
}

.form-row input {
  padding: 6px 8px;
  font-size: 14px;
}

.form-actions {
  margin-top: 10px;
  display: flex;
  gap: 8px;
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

button:nth-child(2) {
  background-color: #7f8c8d;
}

.error {
  color: red;
  margin-top: 8px;
}
</style>
