const express = require('express');
const app = express();
const PORT = 3000;

app.get('/hello', (req, res) => {
  const name = req.query.name || 'Mundo';
  res.status(200).json({ message: `Hola ${name} desde Docker` });
});

app.listen(PORT, () => console.log('API corriendo en puerto 3000'));