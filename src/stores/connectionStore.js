import { defineStore } from 'pinia'

export const useConnectionStore = defineStore('connection', {
  state: () => ({
    connection: null,
  }),

  getters: {
    isConnected: (state) => state.connection !== null,
    connectionId: (state) => state.connection?.id ?? null,
    connectionName: (state) => state.connection?.name ?? '',
    server: (state) => state.connection?.server ?? '',
    database: (state) => state.connection?.database ?? '',
  },

  actions: {
    setConnection(connection) {
      this.connection = {
        id: connection.id,
        name: connection.name,
        server: connection.server,
        database: connection.database,
      }
    },

    clearConnection() {
      this.connection = null
    },
  },
})