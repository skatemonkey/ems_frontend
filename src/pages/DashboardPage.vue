<template>
  <div class="dashboard">
    <h1>Dashboard</h1>

    <!-- Week selector -->
    <div class="week-header">
      <button @click="prev">Prev week</button>

      <div class="week-label">
        Week of {{ formatDate(weekStart) }} - {{ formatDate(weekEnd) }}
      </div>

      <button @click="next">Next week</button>
    </div>

    <!-- Top cards -->
    <div class="cards">
      <div class="card">
        <div class="card-title">Total staff</div>
        <div class="card-value">{{ totalStaff }}</div>
      </div>


      <div class="card">
        <div class="card-title">Total shifts this week</div>
        <div class="card-value">{{ totalShiftsThisWeek }}</div>
      </div>

      <div class="card">
        <div class="card-title">Average shifts per staff</div>
        <div class="card-value">
          {{ averageShiftsPerStaff.toFixed(2) }}
        </div>
      </div>
    </div>

    <!-- Detail sections -->
    <div class="sections">
      <div class="section">
        <h2>Most shifts this week</h2>
        <div v-if="mostBusyStaff.length === 0" class="empty">
          No data
        </div>
        <ul v-else>
          <li v-for="s in mostBusyStaff" :key="s.id">
            {{ s.name }} ({{ shiftsPerStaffMap[s.id] }} shifts)
          </li>
        </ul>
      </div>

      <div class="section">
        <h2>Least shifts this week (but not zero)</h2>
        <div v-if="leastBusyStaff.length === 0" class="empty">
          No data
        </div>
        <ul v-else>
          <li v-for="s in leastBusyStaff" :key="s.id">
            {{ s.name }} ({{ shiftsPerStaffMap[s.id] }} shifts)
          </li>
        </ul>
      </div>

      <div class="section">
        <h2>No shifts this week</h2>
        <div v-if="noShiftStaff.length === 0" class="empty">
          Everyone has at least one shift
        </div>
        <ul v-else>
          <li v-for="s in noShiftStaff" :key="s.id">
            {{ s.name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { getStaffList } from "../api/staffApi";
import { getShiftsByWeek } from "../api/shiftApi";
import { getWeekStart, goPrevWeek, goNextWeek, formatDate } from '@/utils/utils.js';

// data
const staff = ref([]);   // [{id, name, is_active}]
const shifts = ref([]);  // [{id, staff_id, shift_type_id, date}]

// week state
const weekStart = ref(getWeekStart(new Date()));

const weekEnd = computed(() => {
  const d = new Date(weekStart.value);
  d.setDate(d.getDate() + 6);
  return d;
});

// load data
onMounted(async () => {
  const staffRes = await getStaffList();
  staff.value = staffRes.data;
  await loadWeekShifts();
});

watch(weekStart, () => {
  loadWeekShifts();
});

async function loadWeekShifts() {
  const start = formatDate(weekStart.value);
  const end = formatDate(weekEnd.value);
  const res = await getShiftsByWeek(start, end);
  shifts.value = res.data;
}

// basic counts
const totalStaff = computed(() => staff.value.length);

// map: staff_id -> shift count this week
const shiftsPerStaffMap = computed(() => {
  const map = {};
  for (const s of staff.value) {
    map[s.id] = 0;
  }
  for (const shift of shifts.value) {
    if (map[shift.staff_id] == null) map[shift.staff_id] = 0;
    map[shift.staff_id] += 1;
  }
  return map;
});

const totalShiftsThisWeek = computed(() => shifts.value.length);

const averageShiftsPerStaff = computed(() => {
  if (totalStaff.value === 0) return 0;
  return totalShiftsThisWeek.value / totalStaff.value;
});

// helpers for name lookup
function staffById(id) {
  return staff.value.find(s => s.id === id);
}

// most busy staff
const mostBusyStaff = computed(() => {
  const map = shiftsPerStaffMap.value;
  let max = 0;
  for (const id in map) {
    if (map[id] > max) max = map[id];
  }
  if (max === 0) return [];
  return staff.value.filter(s => map[s.id] === max);
});

// least busy staff (only those with at least one shift)
const leastBusyStaff = computed(() => {
  const map = shiftsPerStaffMap.value;
  let min = Infinity;
  for (const id in map) {
    const cnt = map[id];
    if (cnt > 0 && cnt < min) min = cnt;
  }
  if (!isFinite(min)) return [];
  return staff.value.filter(s => map[s.id] === min && map[s.id] > 0);
});

// staff with no shifts
const noShiftStaff = computed(() => {
  const map = shiftsPerStaffMap.value;
  return staff.value.filter(s => (map[s.id] || 0) === 0);
});

// week nav
function prev() {
  goPrevWeek(weekStart);
}

function next() {
  goNextWeek(weekStart);
}


</script>

<style scoped>
.dashboard {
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

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
}

.card {
  background: white;
  border-radius: 4px;
  padding: 12px 14px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.card-title {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 6px;
}

.card-value {
  font-size: 20px;
  font-weight: 600;
}

.sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

.section {
  background: white;
  border-radius: 4px;
  padding: 12px 14px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.section h2 {
  margin: 0 0 8px;
  font-size: 15px;
}

.section ul {
  list-style: none;
  padding: 0;
  margin: 0;
  font-size: 14px;
}

.section li + li {
  margin-top: 4px;
}

.empty {
  font-size: 13px;
  color: #9ca3af;
}
</style>
