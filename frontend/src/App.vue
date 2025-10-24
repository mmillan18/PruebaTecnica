<script setup lang="ts">
import ContractsTable from './components/ContractsTable.vue';
</script>

<template>
  <main style="max-width:900px;margin:auto;padding:1rem">
    <h1>Gestión de Contratos</h1>
    <ContractsTable />
  </main>
</template>


<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
