<template>
  <div class="lead-form">
    <div v-if="submitted" class="lf-success">
      <h3>Danke, {{ firstName }}!</h3>
      <p>Wir haben Ihre Anmeldung erhalten und melden uns in Kürze telefonisch bei Ihnen.</p>
      <button type="button" class="btn-ghost" @click="reset">Weitere Anmeldung</button>
    </div>

    <form v-else @submit.prevent="submit" novalidate>
      <div class="lf-field">
        <label for="lf-name">Name</label>
        <input id="lf-name" v-model.trim="f.name" type="text" autocomplete="name" placeholder="Vor- und Nachname" />
      </div>
      <div class="lf-field">
        <label for="lf-phone">Telefonnummer</label>
        <input id="lf-phone" v-model.trim="f.phone" type="tel" autocomplete="tel" placeholder="+43 660 123 456" />
      </div>
      <div class="lf-field">
        <label for="lf-email">E-Mail</label>
        <input id="lf-email" v-model.trim="f.email" type="email" autocomplete="email" placeholder="name@beispiel.at" />
      </div>
      <div class="lf-field">
        <label for="lf-interest">Was interessiert Sie?</label>
        <select id="lf-interest" v-model="f.interest">
          <option value="" disabled>Bitte wählen</option>
          <option v-for="o in options" :key="o.id" :value="o.id">{{ o.label }}</option>
        </select>
      </div>
      <div class="lf-field" v-if="withMessage">
        <label for="lf-msg">Nachricht <span class="lf-opt">(optional)</span></label>
        <textarea id="lf-msg" v-model.trim="f.message" rows="4"></textarea>
      </div>

      <label class="lf-consent">
        <input type="checkbox" v-model="f.consent" />
        <span>
          Ich bin einverstanden, dass Optivaro meine Angaben zur Kontaktaufnahme verwendet.
          Details in der <router-link to="/datenschutz">Datenschutzerklärung</router-link>.
          Die Einwilligung kann ich jederzeit widerrufen.
        </span>
      </label>

      <p class="lf-err" v-if="err" role="alert">{{ err }}</p>

      <button type="submit" class="btn-gold lf-submit" :disabled="sending">
        {{ sending ? 'Wird gesendet…' : submitLabel }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth.js'
import { sendContactNotification } from '../utils/emailService.js'
import { INTERESTS, CONTACT_ONLY_INTERESTS } from '../content/site.js'

const props = defineProps({
  preselect:   { type: String, default: '' },
  withMessage: { type: Boolean, default: false },
  submitLabel: { type: String, default: 'Jetzt anmelden' },
})

const route = useRoute()
const auth = useAuthStore()

const options = computed(() => props.withMessage ? [...INTERESTS, ...CONTACT_ONLY_INTERESTS] : INTERESTS)
const validPreselect = () => options.value.some(o => o.id === props.preselect) ? props.preselect : ''

const f = reactive({ name: '', phone: '', email: '', interest: validPreselect(), message: '', consent: false })
const err = ref('')
const sending = ref(false)
const submitted = ref(false)
const firstName = computed(() => f.name.split(' ')[0])

function validate() {
  if (f.name.length < 2) return 'Bitte geben Sie Ihren Namen an.'
  if (f.phone.replace(/[^\d]/g, '').length < 6) return 'Bitte geben Sie eine gültige Telefonnummer an.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) return 'Bitte geben Sie eine gültige E-Mail-Adresse an.'
  if (!f.interest) return 'Bitte wählen Sie aus, was Sie interessiert.'
  if (!f.consent) return 'Bitte bestätigen Sie die Datenschutz-Einwilligung.'
  return ''
}

// Herkunft des Leads (z. B. ?utm_source=facebook&utm_campaign=strom-dez)
function leadSource() {
  const q = route.query
  return [q.utm_source, q.utm_campaign].filter(Boolean).join(' / ') || route.path
}

async function submit() {
  err.value = validate()
  if (err.value) return
  sending.value = true

  const data = {
    topic:      f.interest,
    topicLabel: options.value.find(o => o.id === f.interest)?.label,
    name:       f.name,
    phone:      f.phone,
    email:      f.email,
    message:    f.message,
    source:     leadSource(),
  }

  auth.saveContactRequest(data)
  // E-Mail-Fehler sollen die Anmeldung nicht blockieren
  await sendContactNotification(data).catch(e => console.warn('Notification email failed:', e))

  sending.value = false
  submitted.value = true
}

function reset() {
  Object.assign(f, { name: '', phone: '', email: '', interest: validPreselect(), message: '', consent: false })
  submitted.value = false
}
</script>

<style scoped>
.lead-form form { display:flex; flex-direction:column; gap:16px; }
.lf-field { display:flex; flex-direction:column; }
.lf-opt { text-transform:none; letter-spacing:0; color:var(--white-muted); }
.lf-consent { display:flex; gap:10px; align-items:flex-start; text-transform:none; letter-spacing:0; font-size:13px; font-weight:400; color:var(--white-dim); line-height:1.55; cursor:pointer; margin:0; }
.lf-consent input { width:18px; height:18px; min-width:18px; margin-top:2px; padding:0; accent-color:var(--navy); cursor:pointer; }
.lf-consent a { color:inherit; text-decoration:underline; }
.lf-err { color:#b42318; font-size:13px; }
.lf-submit { width:100%; padding:15px; font-size:15px; }
.lf-success { text-align:center; padding:24px 8px; }
.lf-success h3 { font-family:var(--font-d); font-size:28px; font-weight:500; margin-bottom:8px; }
.lf-success p { color:var(--white-dim); font-size:15px; line-height:1.6; margin-bottom:20px; }
</style>
