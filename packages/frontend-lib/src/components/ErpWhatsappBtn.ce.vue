<script setup lang="ts">
import { ref } from 'vue';
import { jsPDF } from 'jspdf';

const props = defineProps<{
  phone: string;
  reportName: string;
}>();

const loading = ref(false);

const handleAction = async () => {
  loading.value = true;
  
  const doc = new jsPDF();
  doc.text(`Relatório: ${props.reportName}`, 10, 10);
  doc.text(`Gerado em: ${new Date().toLocaleString()}`, 10, 20);
  
  // No MVP, enviamos um link estático para a Meta validar. 
  // Em produção, você faria upload do PDF gerado para um S3 aqui.
  const dummyPdf = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";

  try {
    await fetch('http://localhost:3000/send-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: props.phone, pdfUrl: dummyPdf })
    });
    alert('Relatório enviado!');
  } catch (e) {
    alert('Erro ao enviar');
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <button @click="handleAction" class="btn-lib">
    {{ loading ? 'Enviando...' : 'Enviar Relatório' }}
  </button>
</template>

<style>
.btn-lib {
  background-color: #25D366;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-family: sans-serif;
  font-weight: bold;
}
.btn-lib:hover { background-color: #128c7e; }
</style>