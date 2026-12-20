import DefaultTheme from 'vitepress/theme'
import ProtectedContent from './components/ProtectedContent.vue'
import ProjectShowcase from './components/ProjectShowcase.vue'
import Layout from './Layout.vue'
import '@fontsource/cinzel/latin-500.css'
import '@fontsource/cinzel/latin-700.css'
import './styles/index.css'
import './styles/docs.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ProtectedContent', ProtectedContent)
    app.component('ProjectShowcase', ProjectShowcase)
  },
}
