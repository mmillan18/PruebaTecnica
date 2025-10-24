<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { listContracts, deleteContract, type ContractFilters } from '@/services/contracts';

const rows = ref<any[]>([]);
const loading = ref(false);
const error = ref<string|null>(null);
const page = ref(1);
const perPage = ref(10);

const filters = ref<ContractFilters>({
  status: '',
  date_from: '',
  date_to: '',
  q: '',
});

async function fetchData() {
  loading.value = true;
  error.value = null;
  try {
    const res = await listContracts({ ...filters.value, page: page.value, per_page: perPage.value });
    rows.value = res.data ?? res;
  } catch (e: any) {
    error.value = e?.response?.data?.message || e.message;
  } finally {
    loading.value = false;
  }
}

function onDelete(id:number){
  if(confirm('¿Eliminar contrato?')){
    deleteContract(id).then(fetchData);
  }
}

onMounted(fetchData);
watch([page, perPage, filters], fetchData, { deep:true });
</script>

<template>
  <div>
    <h2>Lista de Contratos</h2>

    <div class="filters">
      <input v-model="filters.q" placeholder="Buscar..." />
      <select v-model="filters.status">
        <option value="">Todos</option>
        <option value="draft">Borrador</option>
        <option value="active">Activo</option>
        <option value="closed">Cerrado</option>
        <option value="cancelled">Cancelado</option>
      </select>
      <input type="date" v-model="filters.date_from" />
      <input type="date" v-model="filters.date_to" />
    </div>

    <div v-if="loading">Cargando...</div>
    <div v-else-if="error" class="error">{{ error }}</div>

    <table v-else>
      <thead>
        <tr>
          <th>Título</th>
          <th>Contratista</th>
          <th>Monto</th>
          <th>Estado</th>
          <th>Inicio</th>
          <th>Fin</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="r in rows" :key="r.id">
          <td>{{ r.title }}</td>
          <td>{{ r.contractor_name }}</td>
          <td>{{ r.amount }}</td>
          <td>{{ r.status }}</td>
          <td>{{ r.start_date }}</td>
          <td>{{ r.end_date ?? '—' }}</td>
          <td><button @click="onDelete(r.id)">Eliminar</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.filters {
  display: grid;
  gap: .5rem;
  margin-bottom: 1rem;
  grid-template-columns: 1fr 140px 1fr 1fr;
}
table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border-bottom: 1px solid #ddd;
  padding: .5rem;
}
.error { color: darkred; }
</style>
