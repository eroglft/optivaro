<template>
  <div class="home">

    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-text">
          <p class="eyebrow">Optivaro · Wien</p>
          <h1>Persönliche Beratung,<br>die sich für Sie rechnet.</h1>
          <p class="lead">
            Wir beraten Privatpersonen und Betriebe in Österreich, ehrlich und unverbindlich.
            Melden Sie sich an und wir rufen Sie zurück.
          </p>
          <a href="#anmelden" class="btn-gold">Jetzt anmelden</a>
        </div>
        <div class="hero-form" id="anmelden">
          <h2>Kostenlos anmelden</h2>
          <p class="form-note">Dauert keine Minute. Wir melden uns persönlich bei Ihnen.</p>
          <LeadForm />
        </div>
      </div>
    </section>

    <section class="about">
      <div class="wrap about-grid">
        <h2>{{ ABOUT.title }}</h2>
        <div>
          <p v-for="(t, i) in ABOUT.text" :key="i">{{ t }}</p>
        </div>
      </div>
    </section>

    <section class="values">
      <div class="wrap">
        <h2>Wofür wir stehen</h2>
        <div class="values-grid">
          <div class="value" v-for="v in VALUES" :key="v.title">
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="partners" v-if="PARTNERS.length">
      <div class="wrap">
        <h2>Unsere Partner</h2>
        <div class="partner-row">
          <div class="partner" v-for="p in PARTNERS" :key="p.name">
            <img v-if="p.logo" :src="p.logo" :alt="p.name" />
            <span v-else>{{ p.name }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="closing">
      <div class="wrap closing-inner">
        <h2>Fragen? Wir sind für Sie da.</h2>
        <p>Melden Sie sich an oder schreiben Sie uns an <a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a>.</p>
        <router-link to="/anmelden" class="btn-gold">Zur Anmeldung</router-link>
      </div>
    </section>

  </div>
</template>

<script setup>
import LeadForm from '../components/LeadForm.vue'
import { ABOUT, VALUES, PARTNERS, CONTACT } from '../content/site.js'
</script>

<style scoped>
.wrap { max-width:1080px; margin:0 auto; padding:0 24px; }
section { padding:80px 0; }
h2 { font-family:var(--font-d); font-size:clamp(28px,3.4vw,38px); font-weight:500; line-height:1.15; margin-bottom:28px; }

.hero { padding:72px 0 88px; }
.hero-grid { display:grid; grid-template-columns:1.1fr 1fr; gap:64px; align-items:center; }
.eyebrow { font-size:13px; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold); font-weight:600; margin-bottom:18px; }
.hero h1 { font-family:var(--font-d); font-size:clamp(36px,5vw,58px); font-weight:500; line-height:1.08; margin-bottom:22px; }
.lead { font-size:17px; line-height:1.7; color:var(--white-dim); max-width:460px; margin-bottom:32px; }
.hero-text .btn-gold { display:inline-block; text-decoration:none; }
.hero-form { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:32px; scroll-margin-top:24px; }
.hero-form h2 { font-size:26px; margin-bottom:6px; }
.form-note { font-size:14px; color:var(--white-dim); margin-bottom:22px; }

.about { background:var(--card-sub); }
.about-grid { display:grid; grid-template-columns:1fr 2fr; gap:48px; }
.about p { font-size:17px; line-height:1.75; color:var(--white-dim); margin-bottom:14px; }

.values-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:40px; }
.value { border-top:2px solid var(--gold); padding-top:20px; }
.value h3 { font-size:17px; font-weight:600; margin-bottom:8px; }
.value p { font-size:15px; line-height:1.65; color:var(--white-dim); }

.partners { background:var(--card-sub); }
.partner-row { display:flex; flex-wrap:wrap; gap:16px; }
.partner { flex:1 1 200px; max-width:260px; height:96px; display:flex; align-items:center; justify-content:center; background:var(--card); border:1px solid var(--border); border-radius:10px; padding:16px; font-weight:600; font-size:16px; letter-spacing:0.04em; color:var(--white-dim); }
.partner img { max-height:48px; max-width:100%; object-fit:contain; }

.closing-inner { text-align:center; max-width:620px; }
.closing p { font-size:16px; color:var(--white-dim); margin-bottom:28px; line-height:1.6; }
.closing a:not(.btn-gold) { color:var(--white); }
.closing .btn-gold { display:inline-block; text-decoration:none; }

@media (max-width:860px) {
  section { padding:56px 0; }
  .hero { padding:40px 0 56px; }
  .hero-grid, .about-grid { grid-template-columns:1fr; gap:32px; }
  .values-grid { grid-template-columns:1fr; gap:28px; }
  .hero-form { padding:24px 20px; }
}
</style>
