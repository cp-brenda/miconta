
import { createApp } from 'vue'
import VCalendar from 'v-calendar'
import 'v-calendar/style.css'
import './style.css'
import App from './App.vue'

// Google Analytics 4
const measurementId = 'G-FL3E1S5M7Y'

const analyticsScript = document.createElement('script')
analyticsScript.async = true
analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
document.head.appendChild(analyticsScript)

window.dataLayer = window.dataLayer || []

function gtag() {
  window.dataLayer.push(arguments)
}

gtag('js', new Date())
gtag('config', measurementId)

// Aplicación Vue
const app = createApp(App)

app.use(VCalendar, {})

app.mount('#app')
