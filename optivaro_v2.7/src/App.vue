<template>
  <div class="app-root">
    <header class="site-header" v-if="isPublic">
      <div class="header-inner">
        <router-link to="/" class="brand" @click="mob = false">
          <OptivaroLogo :size="44" />
          <span class="brand-name">OPTIVARO</span>
        </router-link>
        <nav class="nav-links">
          <router-link to="/" exact-active-class="active">Startseite</router-link>
          <router-link to="/kontakt" active-class="active">Kontakt</router-link>
          <router-link to="/anmelden" class="btn-gold nav-cta">Jetzt anmelden</router-link>
        </nav>
        <button class="burger" @click="mob = !mob" aria-label="Menü"><span></span><span></span><span></span></button>
      </div>
      <div class="mobile-menu" v-if="mob" @click="mob = false">
        <router-link to="/">Startseite</router-link>
        <router-link to="/kontakt">Kontakt</router-link>
        <router-link to="/anmelden" class="mob-cta">Jetzt anmelden</router-link>
      </div>
    </header>

    <main class="site-main">
      <router-view />
    </main>

    <CookieBanner ref="cookieBanner" />

    <footer class="site-footer" v-if="isPublic">
      <div class="footer-inner">
        <div>
          <div class="f-brand">OPTIVARO</div>
          <p class="f-text">{{ CONTACT.company }} · {{ CONTACT.country }}</p>
          <p class="f-text"><a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a></p>
        </div>
        <div class="f-links">
          <router-link to="/anmelden">Anmeldung</router-link>
          <router-link to="/kontakt">Kontakt</router-link>
          <router-link to="/impressum">Impressum</router-link>
          <router-link to="/datenschutz">Datenschutz</router-link>
          <router-link to="/agb">AGB</router-link>
          <a href="#" @click.prevent="$refs.cookieBanner.open()">Cookie-Einstellungen</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} {{ CONTACT.company }}</span>
        <router-link to="/admin" class="f-admin">Admin</router-link>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import OptivaroLogo from './components/OptivaroLogo.vue'
import CookieBanner from './components/CookieBanner.vue'
import { CONTACT } from './content/site.js'

const route = useRoute()
const mob = ref(false)
const cookieBanner = ref(null)
// Admin-Bereich + Login bleiben im dunklen Design, die öffentliche Seite ist hell
const isPublic = computed(() => !route.path.startsWith('/admin') && route.path !== '/login')
watchEffect(() => document.body.classList.toggle('theme-light', isPublic.value))
</script>

<style>
.app-root { min-height:100vh; display:flex; flex-direction:column; }
.site-main { flex:1; }

.site-header { background:#fff; border-bottom:1px solid var(--border); position:sticky; top:0; z-index:50; }
.header-inner { max-width:1080px; margin:0 auto; padding:0 24px; height:72px; display:flex; align-items:center; justify-content:space-between; }
.brand { display:flex; align-items:center; gap:10px; text-decoration:none; }
.brand-name { font-family:var(--font-d); font-size:19px; font-weight:700; letter-spacing:0.16em; color:var(--navy); }
.nav-links { display:flex; align-items:center; gap:28px; }
.nav-links a { color:var(--white-dim); text-decoration:none; font-size:15px; }
.nav-links a:hover, .nav-links a.active { color:var(--white); }
.nav-links .nav-cta { color:var(--navy); padding:10px 20px; font-size:14px; text-decoration:none; }
.burger { display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; padding:6px; }
.burger span { display:block; width:22px; height:2px; background:var(--navy); }
.mobile-menu { display:flex; flex-direction:column; border-top:1px solid var(--border); background:#fff; }
.mobile-menu a { padding:16px 24px; color:var(--white); text-decoration:none; font-size:16px; border-bottom:1px solid var(--border); }
.mobile-menu .mob-cta { color:var(--gold); font-weight:600; }

.site-footer { background:var(--navy); color:rgba(255,255,255,0.75); padding:48px 24px 24px; }
.footer-inner { max-width:1080px; margin:0 auto; display:flex; justify-content:space-between; gap:40px; flex-wrap:wrap; padding-bottom:32px; }
.f-brand { font-family:var(--font-d); font-size:18px; font-weight:700; letter-spacing:0.16em; color:var(--gold-light); margin-bottom:12px; }
.f-text { font-size:14px; margin-bottom:6px; }
.site-footer a { color:rgba(255,255,255,0.75); text-decoration:none; }
.site-footer a:hover { color:#fff; }
.f-links { display:grid; grid-template-columns:repeat(2, auto); gap:10px 40px; font-size:14px; }
.footer-bottom { max-width:1080px; margin:0 auto; padding-top:20px; border-top:1px solid rgba(255,255,255,0.1); display:flex; justify-content:space-between; font-size:13px; color:rgba(255,255,255,0.5); }
.site-footer .f-admin { color:rgba(255,255,255,0.25); font-size:12px; }

@media (max-width:720px) {
  .nav-links { display:none; }
  .burger { display:flex; }
  .header-inner { height:64px; padding:0 16px; }
  .site-footer { padding:40px 16px 20px; }
}
</style>
