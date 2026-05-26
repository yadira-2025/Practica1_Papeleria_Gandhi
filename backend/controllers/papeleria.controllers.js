import { TablaProductos } from "../models/papeleria.models.js";

TablaProductos.create({
    producto: "Cuaderno Profesional Cuadro",
    precio: 27,
    stock: "32"
})

TablaProductos.create({
    producto: "Pluma Negra",
    precio: "12",
    stock: "100"
})

TablaProductos.create({
    producto: "Corrector Cinta",
    precio: "20",
    stock: "56"
})

TablaProductos.create({
    producto: "Marcatexto Amarillo",
    precio: "25",
    stock: "30"
})

TablaProductos.create({
    producto: "Plastilina",
    precio: "18",
    stock: "80"
})

TablaProductos.create({
    producto: "Pluma Azul",
    precio: "12",
    stock: "100"
})

export const test = ()=> console.log("Si se esta llamando al controlador correctamente")
