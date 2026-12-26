import './GameCard.css'
function GameCard({ title, text, className, onClick }) {
    return (
        <div className={`card game-card ${className}`} onClick={onClick}>
            <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{text}</p>
                </div>
        </div>
    )
}

export default GameCard