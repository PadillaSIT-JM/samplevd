import './App.css'
import { useState } from 'react'

function App() {
  const [message, setMessage] = useState("Will you be my Valentine? 💖")
  const [accepted, setAccepted] = useState(false)

  const handleYes = () => {
    setAccepted(true)
    setMessage("YAY! 💕 I knew it! 💘")
  }

  const handleNo = () => {
    setMessage("Oh no 😢 Try again 💔")
  }

  return (
    <div className="valentine-container">
      <div className="card">
        <h1>💘 Valentine Invitation 💘</h1>

        <p className="message">{message}</p>

        {!accepted && (
          <div className="buttons">
            <button className="yes" onClick={handleYes}>
              Yes 💖
            </button>
            <button className="no" onClick={handleNo}>
              No 💔
            </button>
          </div>
        )}

        {accepted && <p className="love">See you on Valentine’s Day 🌹</p>}
      </div>
    </div>
  )
}

export default App
