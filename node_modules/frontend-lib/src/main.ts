import { defineCustomElement } from 'vue';
import ErpWhatsappBtn from './components/ErpWhatsappBtn.ce.vue';

// 1. Transformar o componente Vue em um Custom Element (Web Component)
// O sufixo .ce.vue faz o Vue embutir o CSS no Shadow DOM automaticamente
const ErpWhatsappElement = defineCustomElement(ErpWhatsappBtn);

// 2. Registrar o elemento no navegador
// Agora o browser entende a tag <erp-whatsapp-sender>
customElements.define('erp-whatsapp-sender', ErpWhatsappElement);

// 3. Exportar para caso você queira usar como componente normal em outro projeto Vue 3
export { ErpWhatsappBtn };