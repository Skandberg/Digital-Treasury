import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#7B61FF',      // основной фиолетовый
          secondary: '#A78BFA',
          accent: '#B794F4',
          background: '#0F0A1A',
          surface: '#1A102F',
          'on-background': '#E4E0FF',
          'on-surface': '#E4E0FF',
        }
      },
      light: {
        colors: {
          primary: '#6B46C1',
          secondary: '#9F7AEA',
          background: '#F7FAFC',
        }
      }
    }
  }
})