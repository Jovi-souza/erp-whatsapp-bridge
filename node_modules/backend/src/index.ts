import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
app.use(cors({
  origin: '*' // Para o MVP, aceita de qualquer lugar. Em produção, colocamos o domínio do ERP.
}));
app.use(express.json());

const META_API_URL = `https://graph.facebook.com/v20.0/${process.env.META_PHONE_ID}/messages`;

app.post('/send-report', async (req, res) => {
  const { to, pdfUrl } = req.body;

  try {
    const response = await axios.post(META_API_URL, {
      messaging_product: "whatsapp",
      to,
      type: "document",
      document: { link: pdfUrl, filename: "relatorio_erp.pdf" }
    }, {
      headers: { Authorization: `Bearer ${process.env.META_TOKEN}` }
    });
    res.json({ success: true, data: response.data });
  } catch (error: any) {
    res.status(500).json({ error: error.response?.data || 'Erro na API da Meta' });
  }
});

app.listen(3000, () => console.log('🚀 Backend rodando na porta 3000'));