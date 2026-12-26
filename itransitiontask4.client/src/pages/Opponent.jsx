import opponent from '../assets/opponent.png'
import cardBack from '../assets/wild.png'
import { useState, useEffect } from 'react'
function Opponent({ cards, cardIndex, turn }) {
    const [hmac, setHmac] = useState(null)
    const [dialog, setDialog] = useState(null)
    const [prevKey, setPrevKey] = useState(null)

    async function getDialogTextAsync(cardIndex) {
        try {
            if (cardIndex == -1) {
                return "let's start our game\n";
            }
            var cardName = cards[cardIndex].title;
            var response = await fetch(`/GetHmac?cardName=${encodeURIComponent(cardName)}`, {
                signal: AbortSignal.timeout(1_200),
            });

            if (!response.ok) {
                throw new Error(`${response}`);
            }

            var newHmac = await response.text();
            setHmac(newHmac)
            console.log("card " + cardName)
            return `My hint is: ${newHmac}`;

        } catch (err) {
            return "I thought about giving you a hint, but I do not think you deserve it";
        }
    }

    async function getKeyAsync(hmac) {
        try {
            var response = await fetch(`/GetKey?hmac=${hmac}`, {
                signal: AbortSignal.timeout(1_200),
            });



            if (!response.ok) {
                throw new Error(`${response}`);
            }

            var key = await response.text();
            return `You can trust me. Key for prev words: ${key}.`;
        } catch (err) {
            return "You are waiting for hints to help with the check, but I have other plans for now";
        }
    }

    useEffect(() => {
        if (hmac != null) {
            getKeyAsync(hmac).then(setPrevKey) 
        }
        getDialogTextAsync(cardIndex).then(setDialog) 
    }, [turn])

    return (
        <div className="opponent-area">
            <div className="opponent">
                <div className="opponent-name">Demon Lord</div>
                <img className="opponent-img" src={opponent} alt="Opponent" />

                <div className="opponent-hand">
                    <img id='first-opponent-image' src={cardBack} alt="" />
                    <img id='middle-opponent-image' src={cardBack} alt="" />
                    <img id='last-opponent-image' src={cardBack} alt="" />
                </div>
            </div>

            <div className="opponent-dialog">
                <span className="prev-key">{prevKey}</span>

                <br></br>
                {dialog}
            </div>
        </div>
    )
}

export default Opponent