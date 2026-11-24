
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

function App() {

  const productos = [
    { id: 1, img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop", nombre: "Mouse Inalámbrico", descripcion: "Mouse ergonómico, Conexión bluetooh", valor: 89.999 },
    { id: 2, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop", nombre: "Monitor", descripcion: "Graficas Altas, HD, Pro Max", valor: 89.999 },
    { id: 3, img: "https://images.unsplash.com/photo-1632079003110-d694908500da?w=400&h=300&fit=crop", nombre: "Teclado Gaming RGB", descripcion: "Gaming, Sonido relajante, Garantia", valor: 109.922 },
    { id: 4, img: "https://images.unsplash.com/photo-1608280180611-ccbe5e4c589c?w=400&h=300&fit=crop", nombre: "Audifonos Inalambricos", descripcion: "Audifonos de alta calidad, Pro ultra", valor: 89.901 }
  ]

  function Alerta(nombre, descripcion, valor) {
    return alert(`Nombre: ${nombre}, Descripción: ${descripcion}, Valor: ${valor}`)
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />
      
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {productos.map(pd => (
          <div key={pd.id} onClick={() => Alerta(pd.nombre, pd.descripcion, pd.valor)} className="flex flex-col shadow-md p-6 rounded-xl gap-2 hover:bg-black duration-300 transition-all hover:text-white hover:-translate-y-4 cursor-pointer">
            <img src={pd.img} className="rounded-xl" />
            <h3 className="font-bold text-xl">{pd.nombre}</h3>
            <p>{pd.descripcion}</p>
            <p className="text-verde font-bold">${pd.valor}</p>
          </div>
        ))}


      </section>

      <Footer />
    </main>
  )
}

export default App