const mongoose = require('mongoose');

const ProductoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    precio: {
        type: Number,
        required: true
    },
    existencia: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Producto', ProductoSchema);