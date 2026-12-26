import './App.css'
import { useState } from 'react'
import { NavLink, Route, Routes } from 'react-router'
import GamePage from './pages/GamePage'
import SettingsPage from './pages/SettingsPage'
import ChatPage from './pages/ChatPage'


const defaultCards = [
    { title: 'Rock', text: 'Rock' },
    { title: 'Scissors', text: 'Scissors' },
    { title: 'Paper', text: 'Paper' },
]

function App() {
    const [cards, setCards] = useState(defaultCards)

    return (
        <>
            <nav className="navbar navbar-expand bg-body-tertiary">
                <div className="container">
                    <div className="collapse navbar-collapse" id="mainNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/" end>Game</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/settings">Settings</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link" to="/chat">AiChat</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <main className="main container py-4 text-white">
                <Routes>
                    <Route path="/" element={<GamePage cards={cards} />} />
                    <Route path="/settings" element={<SettingsPage cards={cards} setCards={setCards} />} />
                    <Route path="/chat" element={<ChatPage cards={cards} />} />
                </Routes>
            </main>
        </>
    )
}

export default App
