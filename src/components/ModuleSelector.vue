<script setup>
import Card from 'primevue/card'
import Button from 'primevue/button'
import Tag from 'primevue/tag'

import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connectionStore'

const router = useRouter()
const connectionStore = useConnectionStore()

const modules = [
  {
    name: 'Employee List',
    description: 'View employee information',
    icon: 'pi pi-users',
    route: 'employees',
  },
  {
    name: 'Item Selling Price Setup',
    description: 'Manage item selling prices',
    icon: 'pi pi-tags',
    route: 'selling-price',
  },
  {
    name: 'Alteration Value',
    description: 'Manage alteration values',
    icon: 'pi pi-sliders-h',
    route: 'alteration',
  },
]

function openModule(module) {
  router.push({ name: module.route })
}

function changeConnection() {
  connectionStore.clearConnection()
  router.replace({ name: 'connections' })
}
</script>

<template>
  <main class="dagroup-page">
    <header class="dagroup-header">
      <img src="/dagroup-logo.png" alt="DaGroup" class="dagroup-logo" />

      <div>
        <p class="dagroup-eyebrow">DAGROUP</p>
        <h1>Application Modules</h1>
        <p class="dagroup-description">Select a module to continue.</p>
      </div>
    </header>

    <Card class="dagroup-card">
      <template #title>
        <div class="connection-header">
          <span>{{ connectionStore.connectionName }}</span>
          <Tag value="Verified" severity="success" />
        </div>
      </template>

      <template #content>
        <dl class="dagroup-details">
          <div>
            <dt>Server</dt>
            <dd>{{ connectionStore.server }}</dd>
          </div>

          <div>
            <dt>Database</dt>
            <dd>{{ connectionStore.database }}</dd>
          </div>
        </dl>

        <div class="module-grid">
          <button
            v-for="module in modules"
            :key="module.route"
            type="button"
            class="module-card"
            @click="openModule(module)"
          >
            <div class="module-icon">
              <i :class="module.icon"></i>
            </div>

            <div class="module-info">
              <h3>{{ module.name }}</h3>
              <p>{{ module.description }}</p>
            </div>

            <i class="pi pi-chevron-right"></i>
          </button>
        </div>

        <div class="dagroup-actions">
          <Button
            label="Change Connection"
            icon="pi pi-arrow-left"
            variant="outlined"
            @click="changeConnection"
          />
        </div>
      </template>
    </Card>

    <p class="dagroup-footer">DaGroup · Application Modules</p>
  </main>
</template>

<style scoped>
.connection-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.module-grid {
  display: grid;
  gap: 12px;
  margin: 24px 0;
}

.module-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 18px;
  width: 100%;
  border: 1px solid #e2e8d5;
  border-radius: 12px;
  background: white;
  color: #26331b;
  text-align: left;
  cursor: pointer;
  transition: all 0.2s ease;
}

.module-card:hover {
  border-color: var(--p-primary-color);
  background: #f5fae8;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgb(0 0 0 / 6%);
}

.module-card:focus-visible {
  outline: 2px solid var(--p-primary-color);
  outline-offset: 3px;
}

.module-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 10px;
  background: #f5fae8;
  color: #6d8b20;
  font-size: 22px;
}

.module-info {
  flex: 1;
}

.module-info h3 {
  margin: 0 0 5px;
  font-size: 16px;
  font-weight: 600;
}

.module-info p {
  margin: 0;
  font-size: 13px;
  color: #64748b;
}

.pi-chevron-right {
  color: #6d8b20;
}
</style>
