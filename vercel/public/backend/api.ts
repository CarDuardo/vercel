import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
const PORT = 3000;

app.get('/contar', (req: Request, res: Response) => {
  
  const numeros = Array.from({ length: 10 }, (_, i) => i + 1);

  res.json({
    mensagem: 'Contando até 10!',
    resultado: numeros
  });
});

app.listen(PORT, () => {
  console.log(` API rodando em http://localhost:${PORT}`);
});