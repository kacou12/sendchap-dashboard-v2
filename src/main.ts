import './assets/main.css'
import * as Sentry from '@sentry/vue'
import Toast, { useToast, type PluginOptions } from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import type { AxiosError } from 'axios'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedState from 'pinia-plugin-persistedstate'
import App from './App.vue'
import router from './core/router/router.index'

const app = createApp(App)
app.use(Toast, {
  autoClose: 3000,
} as PluginOptions)
const toast = useToast()
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // @ts-ignore err: unknown -> err: AxiosError
      retry: (failureCount, err: AxiosError) => {
        if (err.response?.status === 401) {
          console.log('This works')
          return false // do not retry, trigger error
        }

        // otherwise, restore default
        const defaultRetry = new QueryClient().getDefaultOptions().queries?.retry

        // @ts-ignore
        return Number.isSafeInteger(defaultRetry) ? failureCount < (defaultRetry ?? 0) : false
      },
      onError: (err: AxiosError) => {
        console.log('this doesnt work')
        if (err.response?.status === 401) {
          // clean up session state and prompt for login
          // ex: window.location.reload();
        }
        toast.error(err.response?.data)
      },
      // staleTime: 3600,
    },
    mutations: {
      onError: (_: Error, __: unknown, ___: unknown) => {
        // toast.error('err.response?.data')
      },
    },
  },
})

const pinia = createPinia()

app.use(pinia)
pinia.use(piniaPluginPersistedState)
app.use(router)
app.use(VueQueryPlugin, {
  queryClient,
})

Sentry.init({
  app,
  dsn: import.meta.env.VITE_SENTRY_DSN,
  integrations: [Sentry.browserTracingIntegration(), Sentry.replayIntegration()],
  // Setting this option to true will send default PII data to Sentry.
  // For example, automatic IP address collection on events
  sendDefaultPii: true,

  // Suivi des performances
  tracesSampleRate: 1.0, // 100% en dev, réduire en prod (ex: 0.1)

  // Session Replay
  replaysSessionSampleRate: 0.1, // 10% des sessions
  replaysOnErrorSampleRate: 1.0, // 100% des sessions avec erreurs

  // Environnement
  environment: import.meta.env.MODE, // ou process.env.NODE_ENV
  beforeSend(event, _) {
    // Ne pas envoyer en développement
    if (import.meta.env.DEV) {
      return null
    }
    return event
  },
})

app.mount('#app')
// export { queryClient }
