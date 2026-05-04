<template>
  <div v-if="isOpen" class="modal-overlay">
    <div class="modal-content">
      <div class="modal-header">
        <h3>Enviar WhatsApp</h3>
        <button @click="close" class="close-x">&times;</button>
      </div>
      
      <div class="type-selector">
        <label :class="{ active: data.type === 'text' }">
          <input type="radio" v-model="data.type" value="text" /> 💬 Apenas Texto
        </label>
        <label :class="{ active: data.type === 'document' }">
          <input type="radio" v-model="data.type" value="document" /> 📄 PDF / Arquivo
        </label>
      </div>

      <div class="form-body">
        <div class="form-group">
          <label>Telefone do Cliente:</label>
          <input v-model="data.phone" type="text" placeholder="5511999999999" />
        </div>

        <div v-if="data.type === 'document'" class="document-fields">
          <div class="form-group">
            <label>URL do PDF:</label>
            <input v-model="data.content" type="text" placeholder="https://link-do-pdf.pdf" />
          </div>
          <div class="form-group">
            <label>Nome do Arquivo:</label>
            <input v-model="data.filename" type="text" placeholder="ex: fatura_maio.pdf" />
          </div>
        </div>

        <div class="form-group">
          <label>{{ data.type === 'document' ? 'Mensagem de acompanhamento:' : 'Sua Mensagem:' }}</label>
          <textarea v-model="textMessage" rows="4" placeholder="Digite sua mensagem aqui..."></textarea>
        </div>
      </div>
      
      <div class="actions">
        <button @click="close" class="btn-cancel">Cancelar</button>
        <button @click="confirmSend" :disabled="loading" class="btn-confirm">
          {{ loading ? 'Enviando...' : 'Disparar WhatsApp' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

const isOpen = ref(false);
const loading = ref(false);
const textMessage = ref("");
const data = ref<any>({
  phone: '',
  content: '',
  type: 'text',
  filename: ''
});

onMounted(() => {
  window.addEventListener('open-wpp-modal', (e: any) => {
    data.value = { ...e.detail };
    textMessage.value = e.detail.type === 'text' ? e.detail.content : "";
    isOpen.value = true;
  });
});

const close = () => { isOpen.value = false; loading.value = false; };

const confirmSend = async () => {
  loading.value = true;

  const payload = {
    ...data.value,
    content: data.value.type === 'text' ? textMessage.value : data.value.content,
    caption: data.value.type === 'document' ? textMessage.value : undefined
  };

  try {
    const response = await fetch('http://localhost:3000/send-message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    
    if (response.ok) { alert("✅ Sucesso!"); close(); }
    else { alert("❌ Erro no envio."); }
  } catch (err) {
    alert("❌ Erro de conexão.");
  } finally { loading.value = false; }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed; 
  top: 0; 
  left: 0;
  width: 100%; 
  height: 100%;
  background: rgba(0,0,0,0.5); 
  display: flex; 
  align-items: center; 
  justify-content: center; 
  z-index: 10000;
}

.modal-content {
  background: white; 
  width: 480px; 
  border-radius: 16px;
  padding: 24px; 
  box-shadow: 0 20px 40px rgba(0,0,0,0.2);
  font-family: 'Inter', sans-serif;
}

.modal-header {
  display: flex; 
  justify-content: space-between; 
  align-items: center; 
  margin-bottom: 20px;
}

.close-x {
  border: none; 
  background: none; 
  font-size: 24px; 
  cursor: pointer; 
  color: #999;
}

.type-selector {
  display: flex; gap: 10px; margin-bottom: 20px; background: #f0f0f0; padding: 5px; border-radius: 10px;
}

.type-selector label {
  flex: 1; 
  text-align: center; 
  padding: 10px; 
  cursor: pointer; 
  border-radius: 8px; 
  transition: 0.3s;
  font-size: 14px; 
  font-weight: 500;
}

.type-selector input { 
  display: none; 
}

.type-selector label.active { 
  background: white; 
  box-shadow: 0 2px 5px rgba(0,0,0,0.1); 
  color: #25D366; 
}

.form-group { 
  margin-bottom: 15px; 
}

.form-group label { 
  display: block; 
  margin-bottom: 5px; 
  font-size: 13px; 
  font-weight: 600; 
  color: #555; 
}

.form-group input, .form-group textarea {
  width: 100%; 
  padding: 12px; 
  border: 1px solid #ddd; 
  border-radius: 8px; 
  box-sizing: border-box;
}

.btn-confirm { 
  background: #25D366; 
  color: white; 
  border: none; 
  padding: 12px 24px; 
  border-radius: 8px; 
  cursor: pointer; 
  font-weight: 600; 
  width: 100%;
  margin-top: 10px;
}

.btn-cancel { 
  background: none; 
  border: none; 
  color: #888; 
  cursor: pointer; 
  width: 100%; 
  margin-top: 5px; 
}
</style>