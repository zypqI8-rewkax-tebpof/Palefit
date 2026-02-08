// assets/js/data.js
window.HELADERIA_DATA = {
  sabores: [
    { id:"s1", nombre:"Banana con Arequipe (sin azúcar)", desc:"Helado artesanal sin azúcar, pensado para cuidarte.", precio:12000, categoria:"Fit", tags:["Sin azúcar","Sin gluten","Sin lactosa"], img:"banana.jpg" },
    { id:"s2", nombre:"Mburucuya (sin azúcar)", desc:"Sabor intenso y diferente, estilo artesanal.", precio:12000, categoria:"Fit", tags:["Sin azúcar","Sin gluten","Sin lactosa"], img:"mburucuya.jpg" },
    { id:"s3", nombre:"Chocolate (fit)", desc:"Cremoso, ideal para antojos sin culpa.", precio:12000, categoria:"Fit", tags:["Sin azúcar","Sin gluten","Bajo en calorías"], img:"Chocolate.jpg" },
    { id:"s4", nombre:"Frutilla (fit)", desc:"Frutal y refrescante.", precio:11000, categoria:"Especiales", tags:["Sin azúcar","Sin lactosa"], img:"Frutilla.jpg" },
    { id:"s5", nombre:"Frutos Rojos (fit)", desc:"Frutal y refrescante.", precio:11000, categoria:"Especiales", tags:["Sin azúcar","Sin lactosa"], img:"frutosrojos.jpg" },
    { id:"s6", nombre:"Pistacho (fit)", desc:"Frutal y refrescante.", precio:11000, categoria:"Especiales", tags:["Sin azúcar","Sin lactosa"], img:"pistacho.jpg" },
    { id:"s7", nombre:"Arandanos (fit)", desc:"Frutal y refrescante.", precio:11000, categoria:"Especiales", tags:["Sin azúcar","Sin lactosa"], img:"Arandanos.jpg" }
  ],

  especiales: [
    { id:"e1", nombre:"Paleta Fit (en palito)", desc:"Formato palito, práctico y delicioso.", precio:14000, categoria:"Paletas", tags:["Sin azúcar","Sin gluten"], img:"Helado Palito.jpg" },
    { id:"e2", nombre:"Protein Cookie", desc:"Cookie alta en proteínas (ideal para merienda).", precio:10000, categoria:"Cookies", tags:["Alto en proteína","Sin azúcar"], img:"Cookies.jpg" },
    { id:"e3", nombre:"Pan Dulces Chocolates", desc:"Presentación familiar (ajustable al menú real).", precio:85000, categoria:"Packs", tags:["Familiar"], img:"Pan dulce.jpg" }
  ],

  // ✅ Carrusel principal (Home / Galería)
  carousel: [
    { img:"Carousell 1.png", title:"Fit & delicioso", desc:"Opciones pensadas para cuidarte." },
    { img:"Carousell 2.png", title:"Sabores lleno de Proteinas", desc:"Elegí tus favoritos y armá tu pedido." },
    { img:"Carousell 3.png", title:"Pet-friendly", desc:"Vení con tu mascota." }
  ],

  // ✅ Promos por día (0=Domingo ... 6=Sábado)
  // IMPORTANTE: esto es OBJETO {}, NO array []
  promosPorDia: {
    1: { // Lunes
      title: "Lunes Fit",
      desc: "10% off en paletas proteicas",
      localOnly: true,
      hours: "12:00–21:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    },

    2: { // Martes
      title: "Martes 2x1",
      desc: "2x1 en bochas (selección del día)",
      localOnly: true,
      hours: "16:00–19:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    },

    3: { // Miércoles
      title: "Miércoles Pistacho",
      desc: "Topping gratis en compras desde 2 unidades",
      localOnly: true,
      hours: "12:00–21:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    },

    4: { // Jueves
      title: "Jueves Familiar",
      desc: "Promo pack para compartir (consultar stock)",
      localOnly: true,
      hours: "12:00–21:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    },

    5: { // Viernes
      title: "Viernes After",
      desc: "Descuento especial de tarde",
      localOnly: true,
      hours: "18:00–21:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    },

    6: { // Sábado
      title: "Sábado Pet-friendly",
      desc: "Promo especial (consultar en mostrador)",
      localOnly: true,
      hours: "12:00–21:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    },

    0: { // Domingo
      title: "Domingo Relax",
      desc: "Promo rotativa (consultar en mostrador)",
      localOnly: true,
      hours: "12:00–21:00",
      badge: "Solo en el local",
      validFrom: "2026-02-01",
      validTo: "2026-12-31",
      validMonths: [1,2,3,4,5,6,7,8,9,10,11,12],
      img: "Promo.png"
    }
  }
};