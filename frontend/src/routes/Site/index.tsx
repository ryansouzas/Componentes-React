import CarSection from "../../components/CarSection"
import CommentarySection from "../../components/CommentarySection"
import Footer from "../../components/Footer"
import Header from "../../components/Header"

export default function Site() {

    return (
        <>
            <Header />
            <main>
                <CarSection />
                <CommentarySection />
            </main>
            <Footer />
        </>

    )
}