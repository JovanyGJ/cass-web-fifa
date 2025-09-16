"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaFacebook,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function ProductosPage() {
  const [precio, setPrecio] = useState(50);
  const [query, setQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const products = [
    {
      id: 1,
      title: "Balon Adidas Al Rihla",
      price: "$2,000",
      img: "https://tse2.mm.bing.net/th/id/OIP.hI8iGSilz1wcvSUQDGdE7QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
      desc: "Balón de fútbol oficial de la Copa Mundial de la FIFA 2022™. Diseñado para un rendimiento óptimo en el campo.",

    },
    {
      id: 2,
      title: "Balón oficial UEFA Champions League 2026",
      price: "$2,500",
      img: "https://media.futbolmania.com/media/catalog/product/cache/1/fm_imagen_hover/300x/9df78eab33525d08d6e5fb8d27136e95/J/P/JP1548-5_pelota-futbol-11-adidas-champions-league-25-26-league-box-talla-5--blanco--azul_hover.jpg",
       desc: "Balón de fútbol adidas de la Champions League 2025 2026 talla 5 en caja ",
    },
    {
      id: 3,
      title: "adidas F50 League",
      price: "$3,200",
      img: "https://media.futbolmania.com/media/catalog/product/cache/1/thumbnail/9df78eab33525d08d6e5fb8d27136e95/J/Q/JQ9730_botas-de-futbol-con-tacos-color-purpura-adidas-f50-league-ll-fg-mg-lamine-yamal_1_pie-derecho.jpg",
     desc: "Botas de fútbol sin cordones adidas FG/MG para césped artificial de Lamine Yamal ",
    },
    {
      id: 4,
      title: "adidas Messi Pack",
      price: "$4,000",
      img: "https://media.futbolmania.com/media/catalog/product/cache/1/thumbnail/9df78eab33525d08d6e5fb8d27136e95/J/P/JP7435_botas-de-futbol-color-azul-adidas-f50-elite-fg-messi_1_pie-derecho.jpg",
       desc: "Explora la nueva colección adidas de Leo Messi para el 2025 de botas de fútbol.",
    },
    {
      id: 5,
      title: "Puma Future Pro Hybrid",
      price: "$2,800",
      img: "https://media.futbolmania.com/media/catalog/product/cache/1/thumbnail/9df78eab33525d08d6e5fb8d27136e95/0/4/042065-01_guantes-de-portero-color-negro-puma-future-pro-hybrid_1_completa-dorso-mano-derecha.jpg",
     desc: "Guantes de portero Puma corte híbrido - negros",
    },
    {
      id: 6,
      title: "Playera de la Seleccion Mexicana",
      price: "$2,300",
      img: "https://soccer-jersey-yupoo.com/wp-content/uploads/2022/09/2022-World-Cup-Mexico-Soccer-Jersey-Player-Version-Home-9.jpg",
      desc: "Playera de la seleccion para apoyar a tu equipo mexicano",
    },
  ];

  const visibleProducts = products.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main className="min-h-screen flex flex-col bg-[#FBFF00] text-black font-sans">
      {/* Navbar */}
      <header className="w-full bg-[#D90404] flex items-center justify-between px-6 py-2">
        <div className="text-5xl font-bold">🏟</div>

        {/* Botón hamburguesa en móvil */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars />
        </button>

        {/* Menú normal en desktop */}
<nav className="hidden md:flex gap-3">
  {["inicio"].map((item, idx) => (
    <Link
      key={idx}
      href={item === "inicio" ? "/" : "#"} // Redirige a la raíz del sitio
      className="bg-white text-black px-5 py-1 rounded-md text-lg"
    >
      {item}
    </Link>
  ))}
</nav>

      </header>

      <div className="flex flex-1 p-6 space-x-6">
        {/* Sidebar desktop */}
        <aside className="hidden md:block w-80 bg-white p-6 rounded text-sm border border-[#D9D9D9] space-y-5">
          <SidebarContent precio={precio} setPrecio={setPrecio} />
        </aside>

        {/* Sidebar mobile (deslizable) */}
        <div
          className={`fixed inset-0 z-50 md:hidden transform transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Fondo oscuro */}
          <div
            className="absolute inset-0 bg-black opacity-50"
            onClick={() => setSidebarOpen(false)}
          />

          {/* Contenido del sidebar con scroll */}
          <aside className="relative w-72 h-full bg-white p-6 overflow-y-auto">
            <button
              className="absolute top-4 right-4 text-2xl"
              onClick={() => setSidebarOpen(false)}
            >
              <FaTimes />
            </button>
            <SidebarContent precio={precio} setPrecio={setPrecio} />
          </aside>
        </div>

        <main className="flex-1">
          {/* Barra de búsqueda + filtros a su derecha */}
          <div className="flex items-center flex-wrap gap-3 mb-6 text-sm">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar"
              className="px-3 py-2 rounded-md w-full sm:w-1/3 border border-[#D9D9D9] bg-white focus:outline-none"
            />

            {["Nuevo", "Precio ascendente", "Precio descendente", "Calificación"].map(
              (f) => (
                <button
                  key={f}
                  className="px-3 py-2 rounded-md bg-white text-sm border border-[#D9D9D9] shadow-sm"
                >
                  {f}
                </button>
              )
            )}
          </div>

          {/* Datos de los productos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded shadow p-6 flex flex-col min-h-[500px]"
              >
                <div className="h-72 flex items-center justify-center mb-4">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="max-h-full object-contain"
                  />
                </div>
                <h3 className="font-medium mb-2">{p.title}</h3>
                <p className="text-gray-600 text-sm flex-1">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold">{p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>

      {/* Pie de página */}
      <footer className="bg-gray-50 border-t px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
        <div className="flex flex-col gap-2">
          <div className="flex gap-3 text-xl">
            <FaFacebook className="hover:text-black cursor-pointer" />
            <FaInstagram className="hover:text-black cursor-pointer" />
            <FaYoutube className="hover:text-black cursor-pointer" />
            <FaLinkedin className="hover:text-black cursor-pointer" />
          </div>
        </div>

        <div>
          <h3 className="font-bold mb-2">Casos de uso</h3>
          <ul className="space-y-1">
            <li>Diseño de Interfaz de Usuario</li>
            <li>Diseño de Experiencia de Usuario</li>
            <li>Estructura alámbrica</li>
            <li>Diagramar</li>
            <li>Reunión creativa</li>
            <li>Pizarrón en línea</li>
            <li>Colaboración en equipo</li>
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <h3 className="font-bold mb-2">Explorar</h3>
            <ul className="space-y-1">
              <li>Diseño</li>
              <li>Prototipado</li>
              <li>Características de desarrollo</li>
              <li>Sistemas de diseño</li>
              <li>Características de colaboración</li>
              <li>Proceso de diseño</li>
              <li>FigJam</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-2">Recursos</h3>
            <ul className="space-y-1">
              <li>Blog</li>
              <li>Mejores prácticas</li>
              <li>Colores</li>
              <li>Círculo cromático</li>
              <li>Soporte</li>
              <li>Desarrolladores</li>
              <li>Biblioteca de recursos</li>
            </ul>
          </div>
        </div>
      </footer>
    </main>
  );
} 

/* Sidebar */
function SidebarContent({
  precio,
  setPrecio,
}: {
  precio: number;
  setPrecio: (val: number) => void;
}) {
  return (
    <div className="space-y-5">
      <h2 className="font-bold mb-1 text-lg">Palabras clave</h2>

      <div className="flex flex-wrap gap-2">
        <span className="bg-gray-200 px-2 py-1 rounded text-sm">
          Uniforme ✕
        </span>
        <span className="bg-gray-200 px-2 py-1 rounded text-sm">Tacones ✕</span>
        <div className="flex flex-wrap gap-1">
          <span className="bg-gray-200 px-2 py-1 rounded text-sm">Balón ✕</span>

          <span className="bg-gray-200 px-2 py-1 rounded text-sm">Guantes ✕</span>
        </div>
      </div>

      {/* Uniforme */}
      <div>
        <h3 className="font-semibold flex items-start gap-2">
          <input type="checkbox" defaultChecked className="mt-1" />
          <span className="text-[#1E1E1E] text-lg">Uniforme</span>
        </h3>
        <p className="text-gray-600 text-sm mt-1">
          Uniforme oficial de fútbol, diseñado con tela ligera y transpirable que brinda comodidad y rendimiento en cada partido. 
        </p>
      </div>

      {/* Baloes */}
      <div>
        <h3 className="font-semibold flex items-start gap-2">
          <input type="checkbox" defaultChecked className="mt-1" />
          <span className="text-[#1E1E1E] text-lg">Balones</span>
        </h3>
        <p className="text-gray-600 text-sm mt-1">
          Balones de fútbol de alta calidad, diseñados para un rendimiento óptimo en el campo, con una construcción duradera y un diseño atractivo.
        </p>
      </div>

      {/* tacones */}
      <div>
        <h3 className="font-semibold flex items-start gap-2">
          <input type="checkbox" defaultChecked className="mt-1" />
          <span className="text-[#1E1E1E] text-lg">Tacones</span>
        </h3>
        <p className="text-gray-600 text-sm mt-1">Tacones de alto rendimiento y buena calidad, resistentes a calidad precio</p>
      </div>

      {/* Rango de precio */}
      <div>
        <h3 className="font-semibold mt-2 text-lg">Rango de precio</h3>
        <div className="flex justify-between text-lg text-gray-600">
          <span>$0-5,000</span>
          <span>${precio}</span>
        </div>
        <input
          type="range"
          min="0"
          max="5000"
          value={precio}
          onChange={(e) => setPrecio(Number(e.target.value))}
          className="w-full mt-2"
        />
      </div>

      {/* Colores */}
      <div>
        <h3 className="font-semibold mt-2">Color</h3>
        <ul className="space-y-2 text-lg mt-2">
          <li className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-900 inline-block" />
            Azul
          </li>
          <li className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-600 inline-block" />
            Rosa
          </li>
          <li className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-black inline-block" />
            Negro
          </li>
          <li className="flex items-center gap-2">
  <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
  Verde
</li>

        
        </ul>
      </div>

      {/* Tamaño de la ropa */}
      <div>
        <h3 className="font-semibold mt-2">Tamaño</h3>
        <ul className="space-y-2 text-lg mt-2">
          <li>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="mt-1" /> Chica (C)
            </label>
          </li>
          <li>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="mt-1" /> Mediana (M)
            </label>
          </li>
          <li>
            <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked className="mt-1" /> Grande (G)
            </label>
          </li>
        </ul>
      </div>
    </div>
  );
}