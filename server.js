require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Producto = require('./models/Producto');

const app = express();

// ========================
// MIDDLEWARE
// ========================
app.use(cors());
app.use(express.json());

// ========================
// RUTAS
// ========================
app.get('/productos', async (req, res) => {
    const productos = await Producto.find();
    res.json(productos);
});

app.post('/productos', async (req, res) => {
    const producto = new Producto(req.body);
    await producto.save();
    res.json(producto);
});

app.put('/productos/:id', async (req, res) => {
    const producto = await Producto.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(producto);
});

app.delete('/productos/:id', async (req, res) => {
    await Producto.findByIdAndDelete(req.params.id);
    res.json({ mensaje: 'Producto eliminado' });
});

// ========================
// CONEXIÓN MONGODB + SERVIDOR
// ========================
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB conectado');

    const PORT = process.env.PORT;

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });

})
.catch(err => {
    console.error('Error MongoDB:', err);
});