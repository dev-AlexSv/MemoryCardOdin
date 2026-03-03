import "../styles/card.css";

export function Card({ src, name, onClick }) {
    return (
        <div className="card">
            <img src={src} alt={name} onClick={onClick} />

            <h2>{name}</h2>
        </div>
    );
}
