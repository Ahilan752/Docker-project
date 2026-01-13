import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/greet', (req, res) => {
    const { name } = req.body;
    res.json({ message: `Hello, ${name}! This is from backend.` });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
