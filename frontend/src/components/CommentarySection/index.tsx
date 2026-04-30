import CommentaryCard from '../ComentaryCard';
import './styles.css'

export default function CommentarySection() {
    return (

        <section id="ds-commentary-section">
            <h2>O que estão dizendo</h2>

            <CommentaryCard />
            <CommentaryCard />
            <CommentaryCard />
            <CommentaryCard />
            <CommentaryCard />

        </section>
    );
}