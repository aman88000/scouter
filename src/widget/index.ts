// Turns the Vue component into the HTML tag <fighter-card>.
import { defineCustomElement } from 'vue'
import FighterWidget from './FighterWidget.ce.vue'

// Skip if the script was included twice.
if (!customElements.get('fighter-card')) {
  customElements.define('fighter-card', defineCustomElement(FighterWidget))
}
