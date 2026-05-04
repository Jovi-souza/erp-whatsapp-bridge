import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import axios from 'axios';

const app = express();
app.use(cors({
  origin: '*' // colocar dominio do erp.
}));
app.use(express.json());

const META_API_URL = `https://graph.facebook.com/v20.0/${process.env.META_PHONE_ID}/messages`;
interface MetaSendMessageResponse {
  messages: Array<{ id: string }>;
}

app.post('/send-message', async (req, res) => {
  const { to, type, content, filename } = req.body;

  let data: any = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: to,
    type: type
  };

  if (type === 'text') {
    data.text = { body: content };
  } else if (type === 'document') {
    data.document = { link: content, filename: filename || "arquivo.pdf" };
  }

  try {
    const response = await axios.post<MetaSendMessageResponse>(META_API_URL, data, {
      headers: { Authorization: `Bearer ${process.env.META_TOKEN}` }
    });
    res.json({ success: true, messageId: response.data.messages[0].id });
  } catch (error: any) {
    res.status(500).json({ error: error.response?.data || 'Erro na Meta' });
  }
});

app.listen(3000, () => console.log('🚀 Backend rodando na porta 3000'));