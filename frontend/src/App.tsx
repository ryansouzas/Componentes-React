import Header from "./components/Header"

function App() {

  return (
    <>
      <Header />

      <main>


        <section id="cars">
          <h2>Venha nos visitar</h2>

          <div className="card">
            <img src="/img/carro.png" alt="Carro" />
            <p>Lorem ipsum dolor</p>
          </div>

          <div className="card">
            <img src="/img/carro.png" alt="Carro" />
            <p>Lorem ipsum dolor</p>
          </div>
        </section>


        <section id="testimonials">
          <h2>O que estão dizendo</h2>

          <div className="testimonial">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          </div>

          <div className="testimonial">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          </div>

          <div className="testimonial">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          </div>

          <div className="testimonial">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          </div>

          <div className="testimonial">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer>
        <p>@dscoastshop</p>
        <p>Rua da Praia, 123</p>
      </footer>

    </>

  )
}

export default App
