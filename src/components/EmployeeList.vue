<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connectionStore'

import Card from 'primevue/card'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Tag from 'primevue/tag'
import Message from 'primevue/message'
import IconField from 'primevue/iconfield'
import InputIcon from 'primevue/inputicon'

const router = useRouter()
const connectionStore = useConnectionStore()

const employees = ref([])
const loading = ref(false)
const errorMessage = ref('')

const searchName = ref('')
const selectedActive = ref(1)
const first = ref(0)

const activeOptions = [
  { label: 'All', value: null },
  { label: 'Active', value: 1 },
  { label: 'Inactive', value: 0 },
]

let controller = null

async function fetchEmployees() {
  // Cancel previous unfinished request
  controller?.abort()

  const currentController = new AbortController()
  controller = currentController

  loading.value = true
  errorMessage.value = ''
  first.value = 0

  try {
    const params = new URLSearchParams()

    params.set('connectionId', connectionStore.connectionId)

    if (searchName.value.trim()) {
      params.set('name', searchName.value.trim())
    }

    if (selectedActive.value !== null) {
      params.set('active', selectedActive.value)
    }

    const response = await fetch(`/api/employees?${params.toString()}`, {
      signal: currentController.signal,
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(result.error || 'Failed to retrieve employees.')
    }

    if (controller === currentController) {
      employees.value = result
    }
  } catch (error) {
    if (error.name !== 'AbortError' && controller === currentController) {
      employees.value = []
      errorMessage.value = error.message
    }
  } finally {
    if (controller === currentController) {
      loading.value = false
    }
  }
}

function clearFilters() {
  searchName.value = ''
  selectedActive.value = 1

  fetchEmployees()
}

onMounted(fetchEmployees)

onBeforeUnmount(() => {
  controller?.abort()
})
</script>

<template>
  <main class="dagroup-page dagroup-page-wide">
    <Button
      label="Back to Modules"
      icon="pi pi-arrow-left"
      variant="text"
      @click="router.push({ name: 'modules' })"
    />

    <header class="dagroup-header">
      <img src="/dagroup-logo.png" alt="DaGroup" class="dagroup-logo" />

      <div>
        <p class="dagroup-eyebrow">DAGROUP</p>
        <h1>Employee List</h1>

        <p class="dagroup-description">View and search employee records.</p>
      </div>
    </header>

    <div class="dagroup-toolbar">
      <div class="dagroup-connection-info">
        <i class="pi pi-database"></i>

        <span>
          {{ connectionStore.connectionName }}
          |
          {{ connectionStore.database }}
        </span>
      </div>
    </div>

    <Card class="dagroup-card">
      <template #content>
        <!-- Search filters -->

        <div class="employee-filters">
          <div class="employee-search">
            <label for="searchName">Employee Name</label>

            <IconField>
              <InputIcon class="pi pi-search" />

              <InputText
                id="searchName"
                v-model="searchName"
                placeholder="Search employee..."
                maxlength="100"
                fluid
                @keyup.enter="fetchEmployees"
              />
            </IconField>
          </div>

          <div class="employee-status">
            <label for="activeStatus">Status</label>

            <Select
              v-model="selectedActive"
              inputId="activeStatus"
              :options="activeOptions"
              optionLabel="label"
              optionValue="value"
              placeholder="All"
              fluid
              @change="fetchEmployees"
            />
          </div>

          <Button label="Search" icon="pi pi-search" :loading="loading" @click="fetchEmployees" />

          <Button
            icon="pi pi-refresh"
            severity="secondary"
            variant="outlined"
            aria-label="Reset filters"
            title="Reset filters"
            @click="clearFilters"
          />
        </div>

        <!-- Error message -->

        <Message v-if="errorMessage" severity="error" :closable="false" class="dagroup-feedback">
          {{ errorMessage }}
        </Message>

        <!-- Employee records -->

        <DataTable
          v-model:first="first"
          :value="employees"
          :loading="loading"
          :rows="15"
          :rowsPerPageOptions="[10, 15, 25, 50, 100]"
          paginator
          stripedRows
          removableSort
          scrollable
          size="small"
          class="employee-table"
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown CurrentPageReport"
          currentPageReportTemplate="{first} - {last} of {totalRecords}"
        >
          <template #empty> No employee records found. </template>

          <template #loading> Loading employee records... </template>

          <Column field="ENo" header="Employee No." sortable />

          <Column field="Name" header="Employee Name" sortable />

          <Column field="Nickname" header="Nickname" sortable />

          <Column field="Position" header="Position" sortable />

          <Column field="Contact" header="Contact" />

          <Column field="Email" header="Email" />

          <Column field="AccessDivision" header="Access Division" sortable />

          <Column field="Active" header="Status" sortable>
            <template #body="{ data }">
              <Tag
                :value="data.Active ? 'Active' : 'Inactive'"
                :severity="data.Active ? 'success' : 'secondary'"
              />
            </template>
          </Column>
        </DataTable>

        <div class="employee-record-count">
          Total Records:
          <strong>
            {{ employees.length.toLocaleString() }}
          </strong>
        </div>
      </template>
    </Card>

    <p class="dagroup-footer">DaGroup · Employee List</p>
  </main>
</template>

<style scoped>
.employee-filters {
  display: flex;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}

.employee-filters label {
  display: block;
  margin-bottom: 8px;
  font-size: 13px;
  font-weight: 600;
}

.employee-search {
  flex: 1;
  min-width: 220px;
}

.employee-status {
  width: 160px;
}

.employee-table {
  margin-top: 20px;
}

.employee-record-count {
  margin-top: 16px;
  color: #6c7565;
  font-size: 13px;
  text-align: right;
}

@media (max-width: 600px) {
  .employee-search {
    flex-basis: 100%;
  }

  .employee-status {
    flex: 1;
  }
}
</style>
