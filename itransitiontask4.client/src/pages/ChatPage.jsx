import { useState } from 'react'

function ChatPage({ cards }) {
    const [messages, setMessages] = useState([])
    const [question, setQuestion] = useState('')
    const [busy, setBusy] = useState(false)
    const moves = cards.map(card => card.title)

    async function getAnswerAsync(text) {
        try {
            var response = await fetch(`/Ask`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: text, moves: moves }),
                signal: AbortSignal.timeout(20_000),
            });

            if (!response.ok) {
                throw new Error(`${response}`);
            }

            return await response.text();
        } catch (err) {
            console.error(err);
            return "The spirits are silent";
        }
    }

    async function askAsync(e) {
        e.preventDefault()
        if (question == '' || busy) {
            return
        }

        setBusy(true)
        var answer = await getAnswerAsync(question);
        var move = moves.find(m => question.toLowerCase().includes(m.toLowerCase()))

        setMessages([{ text: question, me: true }, { text: answer, move: move }, ...messages])
        setQuestion('')
        setBusy(false)
    }

    return (
        <div className="mx-auto w-100" style={{ maxWidth: 560 }}>
            <h2>Ask the Spirits</h2>

            <form className="input-group mb-3" onSubmit={askAsync}>
                <input className="form-control bg-dark" value={question}
                    placeholder="What beats Paper?" onChange={e => setQuestion(e.target.value)} />
                <button className="btn btn-warning" type="submit" disabled={busy}>{busy ? '...' : 'Ask'}</button>
            </form>

            {messages.map((message, i) => (
                <div key={i} className={`bg-dark rounded p-2 mb-2 ${message.me ? 'text-end' : 'text-start'}`}>
                    {message.text}
                    {message.move}
                </div>
            ))}
        </div>
    )
}

export default ChatPage
