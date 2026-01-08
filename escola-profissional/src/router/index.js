import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Cursos from '../views/Cursos.vue'
import Contato from '../views/Contato.vue'
import CursoDetalhe from '../views/CursoDetalhe.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/cursos', name: 'Cursos', component: Cursos },
  {
    path: '/cursos/:slug',
    name: 'CursoDetalhe',
    component: CursoDetalhe
  },
  { path: '/contato', name: 'Contato', component: Contato }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
