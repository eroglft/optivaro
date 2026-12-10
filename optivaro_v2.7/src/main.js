import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import HomeView from './views/HomeView.vue'
import AnmeldenView from './views/AnmeldenView.vue'
import KontaktView from './views/KontaktView.vue'
import DatenschutzView from './views/DatenschutzView.vue'
import LoginView from './views/LoginView.vue'
import AdminView from './views/AdminView.vue'
import ImpressumView from './views/ImpressumView.vue'
import AgbView from './views/AgbView.vue'
import './assets/global.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',            component: HomeView },
    { path: '/anmelden/:thema?', component: AnmeldenView },
    // Alte Tarif-Seiten: bestehende Links landen bei der Anmeldung
    { path: '/anbieter',    redirect: '/anmelden/energie' },
    { path: '/rechner',     redirect: '/anmelden/energie' },
    { path: '/vertrag',     redirect: '/anmelden/energie' },
    { path: '/kontakt',     component: KontaktView },
    { path: '/datenschutz', component: DatenschutzView },
    { path: '/login',       component: LoginView },
    { path: '/impressum',   component: ImpressumView },
    { path: '/agb',         component: AgbView },
    { path: '/admin',       component: AdminView,
      beforeEnter: (to, from, next) => {
        const user = JSON.parse(localStorage.getItem('ov_user') || 'null')
        if (user?.role === 'admin') next()
        else next('/login')
      }
    },
  ],
  scrollBehavior: (to) => to.hash ? { el: to.hash } : { top: 0 }
})

const pinia = createPinia()
createApp(App).use(router).use(pinia).mount('#app')
