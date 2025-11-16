<template>
  <div class="shift-page" ref="tableRef">
    <h1>Weekly Shift Schedule</h1>

    <!-- week selector -->
    <div class="week-header">
      <button class="no-pdf" @click="goPrevWeek">Prev week</button>

      <div class="week-label">
        Week of {{ formatDate(weekStart) }} - {{ formatDate(weekEnd) }}
      </div>

      <button class="no-pdf" @click="exportWeekPdf">Export PDF</button>
      <button class="no-pdf" @click="goNextWeek">Next week</button>
    </div>

    <!-- table -->
    <div class="shift-table-wrapper">
      <table class="shift-table">
        <thead>
        <tr>
          <th>Day</th>
          <th v-for="type in shiftTypes" :key="type.id">
            {{ type.name }}
          </th>
        </tr>
        </thead>
        <tbody>
        <tr v-for="day in weekDays" :key="day.toDateString()">
          <td class="day-cell">
            <div class="day-name">{{ formatDayName(day) }}</div>
            <div class="day-date">{{ formatDate(day) }}</div>
          </td>

          <td
              v-for="type in shiftTypes"
              :key="type.id"
              class="shift-cell"
          >
            <div class="staff-list">
              <div
                  v-for="item in assignedForCell(day, type.id)"
                  :key="item.id"
                  class="staff-pill"
              >
                {{ item.staff_name }}
              </div>

              <div
                  v-if="assignedForCell(day, type.id).length === 0"
                  class="empty-text"
              >
                -
              </div>
            </div>

            <button
                class="edit-btn"
                @click="onEditCell(day, type.id)"
            >
              <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#999"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
              </svg>
            </button>


          </td>
        </tr>
        </tbody>
      </table>
    </div>

    <!-- modal -->
    <ShiftManageModal
        v-if="selectedCell"
        :visible="showModal"
        :date="formatDate(selectedCell.day)"
        :shift-type-name="getShiftTypeName(selectedCell.shiftTypeId)"
        :assigned="assignedForCell(selectedCell.day, selectedCell.shiftTypeId)"
        :all-staff="allStaff"
        @close="closeModal"
        @add="handleAddStaff"
        @remove="handleRemoveShiftRow"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from "vue";
import ShiftManageModal from "../components/ShiftManageModal.vue";
import { getShiftTypeList } from "../api/shiftTypeApi";
import { getStaffList } from "../api/staffApi";
import { getShiftsByWeek, addShift, deleteShift } from "../api/shiftApi";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// data from backend
const shiftTypes = ref([]);   // [{id, name, ...}]
const allStaff = ref([]);     // [{id, name, ...}]
const shifts = ref([]);       // [{id, staff_id, shift_type_id, date}]

// state
const weekStart = ref(getWeekStart(new Date()));
const showModal = ref(false);
const selectedCell = ref(null);   // {day: Date, shiftTypeId: number}

// export pdf usage
const tableRef = ref(null);

// week computed values
const weekEnd = computed(() => {
  const d = new Date(weekStart.value);
  d.setDate(d.getDate() + 6);
  return d;
});

const weekDays = computed(() => {
  const arr = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart.value);
    d.setDate(d.getDate() + i);
    arr.push(d);
  }
  return arr;
});

// load core data
onMounted(async () => {
  const [typeRes, staffRes] = await Promise.all([
    getShiftTypeList(),
    getStaffList(),
  ]);

  shiftTypes.value = typeRes.data;
  allStaff.value = staffRes.data;

  await loadWeekData();
});

// reload shifts when week changes
watch(weekStart, () => {
  loadWeekData();
});

async function loadWeekData() {
  const start = formatDate(weekStart.value);
  const end = formatDate(weekEnd.value);

  const res = await getShiftsByWeek(start, end);
  shifts.value = res.data;
}

// helper: name from id
function staffNameFromId(id) {
  const s = allStaff.value.find(x => x.id === id);
  return s ? s.name : "Unknown";
}

// list of shifts for this cell, with staff_name added
function assignedForCell(date, shiftTypeId) {
  const dStr = formatDate(date);
  return shifts.value
      .filter(s => s.date === dStr && s.shift_type_id === shiftTypeId)
      .map(s => ({
        ...s,
        staff_name: staffNameFromId(s.staff_id),
      }));
}

function getShiftTypeName(id) {
  const t = shiftTypes.value.find(x => x.id === id);
  return t ? t.name : "";
}

// open modal
function onEditCell(day, shiftTypeId) {
  selectedCell.value = { day, shiftTypeId };
  showModal.value = true;
}

// close modal
function closeModal() {
  showModal.value = false;
  selectedCell.value = null;
}

// add staff to this cell
async function handleAddStaff(staffId) {
  if (!selectedCell.value) return;

  const payload = {
    staff_id: staffId,
    shift_type_id: selectedCell.value.shiftTypeId,
    date: formatDate(selectedCell.value.day),
  };

  await addShift(payload);
  await loadWeekData();
}

// remove one shift row
async function handleRemoveShiftRow(shiftRowId) {
  await deleteShift(shiftRowId);
  await loadWeekData();
}

// week navigation
function goPrevWeek() {
  const d = new Date(weekStart.value);
  d.setDate(d.getDate() - 7);
  weekStart.value = getWeekStart(d);
}

function goNextWeek() {
  const d = new Date(weekStart.value);
  d.setDate(d.getDate() + 7);
  weekStart.value = getWeekStart(d);
}

async function exportWeekPdf() {
  const hideEls = document.querySelectorAll(".no-pdf, .edit-btn");
  hideEls.forEach(el => (el.style.visibility = "hidden"));

  await nextTick();

  const element = tableRef.value;
  const canvas = await html2canvas(element, { scale: 2 });
  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("landscape", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth - 20;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 10, 10, imgWidth, Math.min(imgHeight, pageHeight - 20));
  pdf.save(`shifts_${formatDate(weekStart.value)}.pdf`);

  // show edit buttons again
  hideEls.forEach(btn => btn.style.visibility = "visible");
}




// helpers
function getWeekStart(date) {
  const d = new Date(date);
  const day = d.getDay();              // 0 Sun, 1 Mon, ...
  const diffToMonday = (day + 6) % 7;  // Monday = 0
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - diffToMonday);
  return d;
}

function formatDate(date) {
  const d = new Date(date);
  return d.toISOString().slice(0, 10);
}

function formatDayName(date) {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return names[date.getDay()];
}
</script>

<style scoped>
.shift-page {
  max-width: 1100px;
  margin: 0 auto;
}

.week-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 12px 0 16px;
}

.week-label {
  font-weight: 600;
}

.shift-table-wrapper {
  background: white;
  padding: 12px;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow-x: auto;
}

.shift-table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ddd;
  padding: 8px;
  font-size: 14px;
  vertical-align: top;
}

th {
  background-color: #f3f4f6;
  text-align: left;
}

.day-cell {
  min-width: 120px;
}

.day-name {
  font-weight: 600;
}

.day-date {
  font-size: 12px;
  color: #6b7280;
}

.shift-cell {
  min-width: 140px;
}

.staff-list {
  min-height: 40px;
}

.staff-pill {
  display: inline-block;
  background-color: #e5f2ff;
  border-radius: 12px;
  padding: 2px 8px;
  margin: 2px 2px;
  font-size: 12px;
}

.empty-text {
  font-size: 12px;
  color: #9ca3af;
}

.edit-btn {
  margin-top: 6px;
  font-size: 12px;
  padding: 4px 8px;
  border-radius: 3px;
  cursor: pointer;
  border: none;
  background-color: #2c3e50;
  color: white;
}

button {
  cursor: pointer;
}

.shift-cell {
  position: relative;
  padding-top: 24px; /* add breathing room */
}

.edit-btn {
  background: transparent;
  border: none;
  color: #999;        /* soft grey */
  cursor: pointer;
  padding: 4px;
  font-size: 16px;
}

.edit-btn:hover {
  color: #777;        /* slightly darker on hover */
}


</style>
