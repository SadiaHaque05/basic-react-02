import { useState } from "react"

export default function Batsmen(){

    const [score, setScore] = useState(0)
    const [sixes, setSixes] = useState(0)

    const handleSingles=()=>{
        const updatedScore = score + 1;
        setScore(updatedScore)
    }
    const handleFour=()=>{
        const updatedScore = score + 4;
        setScore(updatedScore)
    }
    const handleSix=()=>{
        const updatedScore = score + 6;
        const updatedSix = sixes + 1;
        setSixes(updatedSix)
        setScore(updatedScore)
    }


    return(
        <div>
            <h3>Player: Bangla batsmen</h3>
            <p><small>Six:{sixes}</small></p>
            {
                score > 50 && <p>You scored: 50</p>
            }
            <h1>Score:{score}</h1>
            <button onClick={handleSingles}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}