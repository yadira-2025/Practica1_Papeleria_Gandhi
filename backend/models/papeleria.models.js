import { Schema, model } from "mongoose";

const EsquemaProductos = new Schema({
    producto: String,
    precio: Number,
    stock: Number
}) // Esqueleto o campos de una tabla //


export const TablaProductos  = new model("Tabla de productos", EsquemaProductos) // 