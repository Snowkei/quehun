import { createRouter, createWebHashHistory } from 'vue-router'
import CalculatorView from '../views/CalculatorView.vue'

const routes = [
  {
    path: '/',
    name: 'calculator',
    component: CalculatorView
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
