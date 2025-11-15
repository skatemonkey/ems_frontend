<template>
  <nav class="navbar">
    <div class="logo">EMS</div>

    <ul class="nav-links">
      <li><router-link to="/">Dashboard</router-link></li>
      <li><router-link to="/staff">Staff</router-link></li>
      <li><router-link to="/shift-types">Shift Types</router-link></li>
      <li><router-link to="/shift">Shift</router-link></li>
    </ul>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #2c3e50;
  padding: 14px 20px;
  color: white;
}

.logo {
  font-weight: bold;
  font-size: 20px;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 20px;
}

.nav-links a {
  text-decoration: none;
  color: white;
  font-size: 16px;
}

.nav-links a.router-link-active {
  border-bottom: 2px solid #42b983;
  padding-bottom: 3px;
}
</style>
