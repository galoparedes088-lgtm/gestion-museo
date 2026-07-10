// ============================================
// server.js - Servidor Express
// Sistema de Gestión de Museo
// ============================================

const express = require('express');
const cors = require('cors');

const db = require('./database');

const exposicionesRoutes = require('./routes/exposiciones');
const obrasRoutes = require('./routes/obras');
const visitantesRoutes = require('./routes/visitantes');
const boletosRoutes = require('./routes/boletos');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use('/api/exposiciones', exposicionesRoutes);
app.use('/api/obras', obrasRoutes);
app.use('/api/visitantes', visitantesRoutes);
app.use('/api/boletos', boletosRoutes);

app.get('/', (req, res) => {
  res.json({
    sistema: 'Sistema de Gestión de Museo',
    version: '1.0.0',
    endpoints: [
      '/api/exposiciones',
      '/api/obras',
      '/api/visitantes',
      '/api/boletos'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Servidor de Museo corriendo en http://localhost:${PORT}`);
});
