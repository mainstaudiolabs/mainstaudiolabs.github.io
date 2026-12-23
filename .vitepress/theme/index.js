import DefaultTheme from 'vitepress/theme'
import './custom.css'
import Layout from './Layout.vue'
import NewsletterSubscribe from './components/NewsletterSubscribe.vue'
import PluginGrid from './components/PluginGrid.vue'
import PluginCard from './components/PluginCard.vue'
import ProductHero from './components/ProductHero.vue'
import MacInstall from './components/MacInstall.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('NewsletterSubscribe', NewsletterSubscribe)
    app.component('PluginGrid', PluginGrid)
    app.component('PluginCard', PluginCard)
    app.component('ProductHero', ProductHero)
    app.component('MacInstall', MacInstall)
  }
}
