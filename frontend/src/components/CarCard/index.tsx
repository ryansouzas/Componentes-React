import './styles.css'
import carImg from '../../assets/carro.png'

export default function CarCard() {
    return (
        <div className="ds-card-car">
            <img src={carImg} alt="Carro" />
            <p>Lorem ipsum dolor</p>
        </div>
    );
}