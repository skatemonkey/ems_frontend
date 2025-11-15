<template>
  <div v-if="visible" class="modal-backdrop">
    <div class="modal">
      <h2>
        Manage shift
        <span class="subtitle">
          {{ shiftTypeName }} on {{ date }}
        </span>
      </h2>

      <!-- assigned staff -->
      <div class="section">
        <h3>Assigned staff</h3>
        <div v-if="assigned.length === 0" class="empty">
          No staff assigned
        </div>
        <ul v-else class="assigned-list">
          <li v-for="item in assigned" :key="item.id">
            {{ item.staff_name }}
            <button class="small danger" @click="onRemove(item.id)">
              Remove
            </button>
          </li>
        </ul>
      </div>

      <!-- add staff -->
      <div class="section">
        <h3>Add staff</h3>
        <div class="add-row">
          <select v-model="selectedStaffId">
            <option value="">Select staff</option>
            <option
                v-for="s in availableStaff"
                :key="s.id"
                :value="s.id"
            >
              {{ s.name }}
            </option>
          </select>
          <button
              class="small"
              :disabled="!selectedStaffId"
              @click="onAdd"
          >
            Add
          </button>
        </div>
      </div>

      <div class="actions">
        <button @click="$emit('close')">Close</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";

const props = defineProps({
  visible: { type: Boolean, default: false },
  date: { type: String, required: true },           // "YYYY-MM-DD"
  shiftTypeName: { type: String, required: true },
  assigned: { type: Array, default: () => [] },     // [{id, staff_id, staff_name, ...}]
  allStaff: { type: Array, default: () => [] },     // [{id, name, ...}]
});

const emit = defineEmits(["close", "add", "remove"]);

const selectedStaffId = ref("");

// staff not in assigned list
const availableStaff = computed(() =>
    props.allStaff.filter(
        s => !props.assigned.some(a => a.staff_id === s.id)
    )
);

function onAdd() {
  if (!selectedStaffId.value) return;
  emit("add", Number(selectedStaffId.value));  // staff_id
  selectedStaffId.value = "";
}

function onRemove(shiftRowId) {
  emit("remove", shiftRowId);                 // shift.id
}
</script>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
}

.modal {
  background: white;
  padding: 16px 20px;
  border-radius: 4px;
  width: 420px;
  max-width: 95vw;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

h2 {
  margin: 0 0 8px;
  font-size: 18px;
}

.subtitle {
  display: block;
  font-size: 13px;
  color: #6b7280;
  margin-top: 4px;
}

.section {
  margin-top: 12px;
}

h3 {
  margin: 0 0 6px;
  font-size: 14px;
}

.assigned-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.assigned-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 0;
  font-size: 14px;
}

.empty {
  font-size: 13px;
  color: #9ca3af;
}

.add-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

select {
  flex: 1;
  padding: 4px 6px;
  font-size: 14px;
}

button {
  cursor: pointer;
  padding: 6px 10px;
  border-radius: 3px;
  border: none;
  background-color: #2c3e50;
  color: white;
  font-size: 13px;
}

button.small {
  padding: 4px 8px;
  font-size: 12px;
}

button.danger {
  background-color: #b91c1c;
}

.actions {
  margin-top: 16px;
  text-align: right;
}
</style>
