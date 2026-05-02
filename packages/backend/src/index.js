import express from 'express';
import cors from 'cors';
import axios from 'axios';
import 'dotenv/config';
const app = express();
app.use(cors());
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
    }
    catch (error) {
        res.status(500).json({ error: error.response?.data || 'Erro na API da Meta' });
    }
});
app.listen(3000, () => console.log('🚀 Backend rodando na porta 3000'));
//# sourceMappingURL=index.js.map