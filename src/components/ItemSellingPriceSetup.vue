<script setup>
import Button from 'primevue/button'
import Card from 'primevue/card'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connectionStore'

const router = useRouter()
const connectionStore = useConnectionStore()
</script>

<template>
  <main class="dagroup-page dagroup-page-wide">
    <Button
      label="Back to Modules"
      icon="pi pi-arrow-left"
      variant="text"
      @click="router.push({ name: 'modules' })"
    />

    <div class="dagroup-toolbar">
      <h1>Item Selling Price Setup</h1>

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
        <!-- Employee DataTable will be placed here -->

        <p>Connection ID: {{ connectionStore.connectionId }}</p>
        <p>Server: {{ connectionStore.server }}</p>
        <p>Database: {{ connectionStore.database }}</p>
      </template>
    </Card>

    <p class="dagroup-footer">DaGroup · Item Selling Price</p>
  </main>
</template>
