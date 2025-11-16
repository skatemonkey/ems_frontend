<template>
  <nav class="navbar">
    <div class="logo">EMS</div>

    <ul class="nav-links">
      <li><router-link to="/">仪表板</router-link></li>
      <li><router-link to="/staff">员工管理</router-link></li>
      <li><router-link to="/shift-types">班次类型</router-link></li>
      <li><router-link to="/shift">排班表</router-link></li>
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
