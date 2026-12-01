
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProductCard from "./components/ProductCard"

function App() {

  const productos = [
    { id: 1, 
      img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&h=300&fit=crop", 
      nombre: "Mouse Inalámbrico", 
      descripcion: "Mouse ergonómico, Conexión bluetooh", 
      valor: 89.999,
      stock: 4 
    },
    { id: 2, 
      img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=300&fit=crop", 
      nombre: "Monitor", 
      descripcion: "Graficas Altas, HD, Pro Max", 
      valor: 89.999,
      stock: 2
    },
    { id: 3, 
      img: "https://images.unsplash.com/photo-1632079003110-d694908500da?w=400&h=300&fit=crop", 
      nombre: "Teclado Gaming RGB", 
      descripcion: "Gaming, Sonido relajante, Garantia", 
      valor: 109.922,
      stock: 3
    },
    { id: 4, 
      img: "https://images.unsplash.com/photo-1608280180611-ccbe5e4c589c?w=400&h=300&fit=crop", 
      nombre: "Audifonos Inalambricos", 
      descripcion: "Audifonos de alta calidad, Pro ultra", 
      valor: 89.901,
      stock: 6
    },
    { id: 5, 
      img: "https://images.unsplash.com/photo-1622750342107-4b60e2704157?w=400&h=300&fit=crop", 
      nombre: "Webcam Full HD", 
      descripcion: "1080p, micrófono integrado", 
      valor: 129.901,
      stock: 1
    }
  ]


  return (
    <main className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-10">
      <Navbar />

      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {productos.map(pd => (
          <ProductCard key={pd.id} nombre={pd.nombre} descripcion={pd.descripcion} valor={pd.valor} imagen={pd.img} stock={pd.stock}/>
        ))}

      </section>

      <Footer />
    </main>
  )
}

export default App