import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue"; // Updated component name

const routes = [
  {
    path: "/",
    name: "HomeView",

    component: HomeView, // 👈 Use o componente aqui
  },
  {
    path: "/pedidos",
    name: "Pedidos",
    component: () =>
      import(/* webpackChunkName: "pedido" */ "../views/PedidosView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
