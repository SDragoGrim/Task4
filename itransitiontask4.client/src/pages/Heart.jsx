import './Heart.css'
function Hearts({ lives }) {
    return (
        <div className="hearts">
            {Array(lives).fill(null).map((_, i) => (
                <span key={i} className="heart" />
            ))}
        </div>
    )
}

export default Hearts