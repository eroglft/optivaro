<template>
  <div class="kontakt">
    <div class="grid">
      <div class="intro">
        <p class="eyebrow">Kontakt</p>
        <h1>Schreiben Sie uns.</h1>
        <p>Wir melden uns in der Regel innerhalb von 24 Stunden.</p>
        <p class="mail">
          <span>E-Mail</span>
          <a :href="`mailto:${CONTACT.email}`">{{ CONTACT.email }}</a>
        </p>
      </div>
      <div class="box">
        <LeadForm with-message submit-label="Nachricht senden" />
      </div>
    </div>
  </div>
</template>

<script setup>
import LeadForm from '../components/LeadForm.vue'
import { CONTACT } from '../content/site.js'
</script>

<style scoped>
.kontakt { padding:64px 24px 88px; }
.grid { max-width:1000px; margin:0 auto; display:grid; grid-template-columns:1fr 1.2fr; gap:56px; align-items:start; }
.eyebrow { font-size:13px; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold); font-weight:600; margin-bottom:12px; }
h1 { font-family:var(--font-d); font-size:clamp(32px,4.5vw,46px); font-weight:500; line-height:1.1; margin-bottom:16px; }
.intro p { font-size:16px; color:var(--white-dim); line-height:1.65; }
.mail { margin-top:28px; display:flex; flex-direction:column; gap:4px; }
.mail span { font-size:12px; letter-spacing:0.1em; text-transform:uppercase; color:var(--gold); font-weight:600; }
.mail a { color:var(--white); font-size:17px; }
.box { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:32px; }
@media (max-width:800px) {
  .kontakt { padding:32px 16px 56px; }
  .grid { grid-template-columns:1fr; gap:28px; }
  .box { padding:24px 20px; }
}
</style>
