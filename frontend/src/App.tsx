import CarSection from "./components/CarSection"
import CommentarySection from "./components/CommentarySection"
import Header from "./components/Header"

function App() {

  return (
    <>
      <Header />

      <main>

        <CarSection />
        <CommentarySection />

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
