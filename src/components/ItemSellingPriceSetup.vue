<script setup>
import Button from 'primevue/button'
import { useRouter } from 'vue-router'
import { useConnectionStore } from '@/stores/connectionStore'

const router = useRouter()
const connectionStore = useConnectionStore()
</script>

<template>
  <main class="dagroup-page">
    <Button
      label="Back to Modules"
      icon="pi pi-arrow-left"
      variant="text"
      @click="router.push({ name: 'modules' })"
    />

    <h1>Item Selling Price Setup</h1>

    <p>Connection: {{ connectionStore.connectionName }}</p>
    <p>Connection ID: {{ connectionStore.connectionId }}</p>
    <p>Server: {{ connectionStore.server }}</p>
    <p>Database: {{ connectionStore.database }}</p>
  </main>
</template>
