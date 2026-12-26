import "./CardCarousel.css"
import GameCard from "./GameCard"
import { useState } from 'react'

function additionalCard(isFirst, length) {
    if (length > 3 && isFirst) {
        return <GameCard className='first-hiden-child' title='' text=''></GameCard>
    }
    if (length > 4 && !isFirst) {
        return <GameCard className='last-hiden-child' title='' text=''></GameCard>
    }
}
function CardCarousel({ cards, onPlay }) {
    const [step, setStep] = useState(0)
    
    return (
        <div className="carousel">
            <div className="row align-items-center justify-content-center">
                <div className="col-auto order-2 order-lg-1">
                    <button className="btn" type="button" onClick={() => setStep((step + cards.length - 1) % cards.length)} aria-label="Previous">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    </button>
                </div>

                <div className="hand d-flex justify-content-center py-3">
                    {additionalCard(true, cards.length)}
                    <GameCard className='first-child' onClick={() => onPlay(step % cards.length)} title={cards[step % cards.length].title} text={cards[step % cards.length].title}></GameCard>
                    <GameCard className='middle-child' onClick={() => onPlay((step + 1) % cards.length)} title={cards[(step + 1) % cards.length].title} text={cards[(step + 1) % cards.length].title}></GameCard>
                    <GameCard className='last-child' onClick={() => onPlay((step + 2) % cards.length)} title={cards[(step + 2) % cards.length].title} text={cards[(step + 2) % cards.length].title}></GameCard>
                    {additionalCard(false, cards.length)}
                </div>

                <div className="col-auto order-3">
                    <button className="btn" type="button" onClick={() => setStep((step + cards.length + 1) % cards.length)} aria-label="Next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    </button>
                </div>
            </div>

         
        </div>
    )
}

export default CardCarousel