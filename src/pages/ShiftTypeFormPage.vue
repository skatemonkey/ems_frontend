<template>
  <div class="shift-type-form-page">
    <h1>{{ isEdit ? "Edit Shift Type" : "Add Shift Type" }}</h1>

    <form @submit.prevent="onSubmit" class="shift-type-form">
      <div class="form-row">
        <label>Name</label>
        <input v-model="form.name" required />
      </div>

      <div class="form-row">
        <label>Description</label>
        <textarea v-model="form.description" rows="3" />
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
  createShiftType,
  updateShiftType,
  getShiftTypeById,
} from "../api/shiftTypeApi";

const route = useRoute();
const router = useRouter();

const isEdit = ref(false);
const error = ref("");

const form = ref({
  name: "",
  description: "",
});

onMounted(async () => {
  const id = route.params.id;
  if (id) {
    isEdit.value = true;
    try {
      const res = await getShiftTypeById(id);
      form.value = {
        name: res.data.name,
        description: res.data.description ?? "",
      };
    } catch (e) {
      console.error(e);
      error.value = "Failed to load shift type";
    }
  }
});

async function onSubmit() {
  try {
    error.value = "";
    const id = route.params.id;

    if (isEdit.value && id) {
      await updateShiftType(id, form.value);
    } else {
      await createShiftType(form.value);
    }

    router.push("/shift-types");
  } catch (e) {
    console.error(e);
    error.value = "Failed to save shift type";
  }
}

function goBack() {
  router.push("/shift-types");
}
</script>

<style scoped>
.shift-type-form-page {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 16px;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.shift-type-form {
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

.form-row input,
.form-row textarea {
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
