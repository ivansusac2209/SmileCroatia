import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/libre-caslon-text/400.css'
import './style.css'
import App from './App.vue'
import { router } from './router'

// Remove form data saved by earlier versions, which included unrestricted free text and upload metadata.
try {
  sessionStorage.removeItem('smilecroatia-inquiry')
  sessionStorage.removeItem('smilecroatia-inquiry-v2')
} catch {
  // Storage may be unavailable; the app does not depend on it.
}

createApp(App).use(createPinia()).use(router).mount('#app')
