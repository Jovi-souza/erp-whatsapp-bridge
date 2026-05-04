import { defineCustomElement } from 'vue';
import WppModal from './components/WppModal.ce.vue';
import { WhatsappService } from './service/WhatsappService';

const WppModalElement = defineCustomElement(WppModal);
customElements.define('wpp-sdk-modal', WppModalElement);

const modalInstance = document.createElement('wpp-sdk-modal');
document.body.appendChild(modalInstance);

(window as any).WppService = WhatsappService;