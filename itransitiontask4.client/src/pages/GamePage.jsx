import './GamePage.css'
import CardCarousel from './CardCarousel.jsx'
import Opponent from './Opponent.jsx'
import Hearts from './Heart.jsx'
import { useState, useEffect } from 'react'

function GamePage({ cards }) {
    const [turn, setTurn] = useState(0)
    const [round, setRound] = useState(null)
    const [heroLives, setHeroLives] = useState(3)
    const [demonLives, setDemonLives] = useState(3)
    const [demonCardIndex, setDemonCardIndex] = useState(-1)
    const gameOver = heroLives === 0 || demonLives === 0

    async function getRandomAsync() {
        try {
            var response = await fetch(`/GetRandomCardIndex?cardCount=${cards.length}`, {
                signal: AbortSignal.timeout(1_200),
            });

            if (!response.ok) {
                throw new Error(`${response}`);
            }

            var index = Number(await response.text());
            setDemonCardIndex(index)
            setTurn(t => t + 1)
            return index;
        } catch (err) {
            var buffer = new Uint8Array(1);
            var randomValue = cards.length + 1;

            while (randomValue >= cards.length) {
                crypto.getRandomValues(buffer);
                randomValue = buffer[0];
            };

            setDemonCardIndex(randomValue)
            setTurn(t => t + 1)
            return randomValue;
        }
    }

    function setLives(diff) {

        if (diff == 0) {
            return
        } if (diff % 2 == 1) {
            setDemonLives(demonLives - 1)
        } else {
            setHeroLives(heroLives - 1)
        }
    }

    async function playAsync(hero) {
        if (gameOver || round || demonCardIndex < 0) {
            return
        }
        const demon = demonCardIndex
        const diff = (demon - hero + cards.length) % cards.length

        setRound({ hero, demon })
        setLives(diff)
    }

    useEffect(() => {
        getRandomAsync() 
    }, [])

    useEffect(() => {
        if (!round) {
            return
        }
        getRandomAsync() 
        const timer = setTimeout(() => setRound(null), 1000)
        return () => clearTimeout(timer)
    }, [round])

    function restart() {
        setRound(null)
        setHeroLives(3)
        setDemonLives(3)
    }

    const names = cards.map(card => card.title.trim().toLowerCase())

    if (cards.length % 2 === 0 || new Set(names).size !== names.length) {
        return <p>Moves must be odd in number and have different names</p>
    }
    return (
        <>
            <Opponent cards={cards} cardIndex={demonCardIndex} turn={turn} />
            <div className="game-table">
                <div className="d-flex justify-content-center gap-4 my-auto py-2">
                    <div>
                        <Hearts lives={heroLives} />
                        <div id="heroCard" className="card-place">
                            {round && cards[round.hero].title}
                        </div>
                    </div>
                    <div>
                        <Hearts lives={demonLives} />
                        <div id="demonCard" className="card-place">
                            {round && cards[round.demon].title}
                        </div>
                    </div>
                </div>

                <CardCarousel cards={cards} onPlay={playAsync} />


            </div>
            {gameOver && (
                <div className="game-over">
                    {demonLives === 0 ? <h2 style={{ color: 'green' }}>{'Won!'}</h2> : <h2 style={{ color: 'red' }}>{'Lose!'}</h2>}
                    <button className="btn btn-danger" type="button" onClick={restart}>Restart</button>
                </div>
            )}
        </>
    )
}

export default GamePage