import './styles.css'
import carImg from '../../assets/carro.png'

export default function CarSection() {
    return (

        <section id="ds-cars">
            <h2>Venha nos visitar</h2>

            <div className="ds-card-car">
                <img src={carImg} alt="Carro" />
                <p>Lorem ipsum dolor</p>
            </div>

            <div className="ds-card-car">
                <img src={carImg} alt="Carro" />
                <p>Lorem ipsum dolor</p>
            </div>
        </section>

    );
}