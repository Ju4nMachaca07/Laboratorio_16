const express = require('express');
const cors = require('cors');
const productosRoutes = require('./backend/routes/productsRoutes');
const sequelize = require('./backend/db');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/products', productosRoutes);

sequelize.sync()
    .then(() => {
        console.log('Base de datos sincronizada');
        app.listen(3001, () => {
            console.log('Backend corriendo en http://localhost:3001');
        });
    })
    .catch(err => {
        console.error('Error al sincronizar base de datos:', err);
    });