import { useState } from 'react'

function SettingsPage({ cards, setCards }) {
    const [dragIndex, setDragIndex] = useState(null)

    function rename(index, title) {
        var newCards = [...cards]
        newCards[index] = { title: title, text: title }
        setCards(newCards)
    }

    function drop(index) {
        var newCards = [...cards]
        var card = newCards[dragIndex]
        newCards.splice(dragIndex, 1)
        newCards.splice(index, 0, card)
        setCards(newCards)
    }

    async function addAsync() {
        try {
            var used = cards.map(card => `used=${encodeURIComponent(card.title)}`).join('&')
            var response = await fetch(`/GetNames?${used}`, {
                signal: AbortSignal.timeout(1_200),
            });

            if (!response.ok) {
                throw new Error(`${response.status}`);
            }

            var names = await response.json();
            setCards([...cards, ...names.map(name => ({ title: name, text: name }))])
        } catch (err) {
            alert("Can not add new moves");
        }
    }

    function remove() {
        setCards(cards.slice(0, -2))
    }
    function isDuplicate(i) {
        return cards.some((card, j) => j !== i && card.title.trim().toLowerCase() == cards[i].title.trim().toLowerCase())
    }
    var hasDuplicates = cards.some((_, i) => isDuplicate(i))

    return (
        <div className="container">
            <h2>Moves</h2>

            <ul className="list-group align-items-center mb-3">
                {cards.map((card, i) => (
                    <li key={i} className="list-group-item bg-dark d-flex" draggable
                        onDragStart={() => setDragIndex(i)}
                        onDragOver={e => e.preventDefault()}
                        onDrop={() => drop(i)}>
                        <span>⠿</span>
                        <input className={`form-control bg-dark ${isDuplicate(i) ? 'is-invalid' : ''}`}
                            value={card.title}
                            onChange={e => rename(i, e.target.value)} />
                    </li>
                ))}
            </ul>
            {hasDuplicates && <p className="mt-3">Move names must be different.</p>}
            {cards.length >= 15 && <p className="mt-3">Too many cards</p>}



            <button className="btn btn-success me-2" type="button" onClick={addAsync} disabled={cards.length >= 15}>Add 2 cards</button>
            <button className="btn btn-danger" type="button" onClick={remove} disabled={cards.length <= 3}>Remove 2 cards</button>
        </div>
    )
}

export default SettingsPage