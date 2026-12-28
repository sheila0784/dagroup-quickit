import { createRouter, createWebHistory } from 'vue-router'
import { useConnectionStore } from '../stores/connectionStore'

import ConnectionSelector from '../components/ConnectionSelector.vue'
import ModuleSelector from '../components/ModuleSelector.vue'
import EmployeeList from '../components/EmployeeList.vue'
import ItemSellingPriceSetup from '../components/ItemSellingPriceSetup.vue'
import AlterationValue from '../components/AlterationValue.vue'

const routes = [
  {
    path: '/',
    name: 'connections',
    component: ConnectionSelector,
  },
  {
    path: '/modules',
    name: 'modules',
    component: ModuleSelector,
    meta: { requiresConnection: true },
  },
  {
    path: '/employees',
    name: 'employees',
    component: EmployeeList,
    meta: { requiresConnection: true },
  },
  {
    path: '/selling-price',
    name: 'selling-price',
    component: ItemSellingPriceSetup,
    meta: { requiresConnection: true },
  },
  {
    path: '/alteration',
    name: 'alteration',
    component: AlterationValue,
    meta: { requiresConnection: true },
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const connectionStore = useConnectionStore()

  if (to.meta.requiresConnection && !connectionStore.isConnected) {
    return { name: 'connections' }
  }
})

export default router
