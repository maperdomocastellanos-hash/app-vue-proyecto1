// importamos: 
// Seguir la documentacion en https://router.vuejs.org/guide/

// En este archivo configuramos la navegacion de rutas

import Inicio from "../views/Inicio.vue";
import Productos from "../views/Productos.vue";
import Login from "../views/Login.vue";
import { createRouter, createWebHistory } from "vue-router";
import Blog from "../views/Blog.vue";

const misRutas = [
  {
    path: '/',
    redirect: '/Inicio'
  },
  {
    path: '/Inicio',
    component: Inicio
  },
  {
    path: '/Productos',
    component: Productos
  },
  {
    path: '/Login',
    component: Login
  },
  {
    path: '/Blog',
    component: Blog
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/Inicio'
  }
]

export const router = createRouter({
  history: createWebHistory('/app-vue-proyecto1/'),
  routes: misRutas,
})