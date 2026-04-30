import CarSection from "./components/CarSection"
import Header from "./components/Header"

function App() {

  return (
    <>
      <Header />

      <main>

        <CarSection />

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
