import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'   // ← этот файл мы создавали

createApp(App)
  .use(vuetify)
  .mount('#app')