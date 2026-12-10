<template>
  <div class="anmelden">
    <div class="box">
      <p class="eyebrow">{{ heading.eyebrow }}</p>
      <h1>{{ heading.title }}</h1>
      <p class="sub">Tragen Sie sich ein. Wir rufen Sie zurück, kostenlos und unverbindlich.</p>
      <LeadForm :preselect="thema" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import LeadForm from '../components/LeadForm.vue'
import { INTERESTS } from '../content/site.js'

// /anmelden/:thema? — Kampagnen-Link, z. B. /anmelden/energie
const route = useRoute()
const thema = computed(() => route.params.thema || '')
const heading = computed(() => {
  const match = INTERESTS.find(i => i.id === thema.value)
  return match
    ? { eyebrow: 'Anmeldung', title: match.label }
    : { eyebrow: 'Optivaro', title: 'Jetzt anmelden' }
})
</script>

<style scoped>
.anmelden { padding:56px 24px 80px; }
.box { max-width:480px; margin:0 auto; background:var(--card); border:1px solid var(--border); border-radius:12px; padding:36px 32px; }
.eyebrow { font-size:13px; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold); font-weight:600; margin-bottom:10px; }
h1 { font-family:var(--font-d); font-size:clamp(30px,5vw,40px); font-weight:500; line-height:1.15; margin-bottom:10px; }
.sub { font-size:15px; color:var(--white-dim); line-height:1.6; margin-bottom:26px; }
@media (max-width:560px) {
  .anmelden { padding:24px 16px 56px; }
  .box { padding:26px 20px; }
}
</style>
