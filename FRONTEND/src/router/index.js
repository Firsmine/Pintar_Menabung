import { createRouter, createWebHistory } from "vue-router";
import { isAuthenticated } from "../services/api";
import LoginView from "../view/LoginView.vue";
import RegisterView from "../view/RegisterView.vue";
import WalletView from "../view/WalletView.vue";
import OverviewView from "../view/OverviewView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", redirect: "/login" },
    {
      path: "/register",
      name: "register",
      component: RegisterView,
      meta: { guessOnly: true },
    },
    {
      path: "/login",
      name: "login",
      component: LoginView,
      meta: { guessOnly: true },
    },
    {
      path: "/wallets",
      name: "wallets",
      component: WalletView,
      meta: { requiredAuth: true },
    },
    {
      path: "/overview",
      name: "overview",
      component: OverviewView,
      meta: { requiredAuth: true },
    },
  ],
});
router.beforeEach((to) => {
  const authenticated = isAuthenticated();
  if (t0.meta.guessOnly && authenticated) {
    return { name: wallets };
  }
  if (to.meta.requiredAuth && !authenticated) {
    return {
      name: "login",
      query: { redirect: to.fullPath },
    };
  }
});
export default router;
