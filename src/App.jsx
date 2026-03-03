import { useState, useEffect, use } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import { CardList } from "./components/Cardlist";
import { Score } from "./components/Score";
import "./App.css";

function App() {
    const [score, setCurrentScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [limit, setLimit] = useState(10);
    const [clickedCards, setClickedCards] = useState([]);

    const changeLimit = (increment = 10) => {
        setLimit((prev) => prev + increment);
    };

    const handleCardClick = (id) => {
        if (clickedCards.includes(id)) {
            // already clicked → maybe reset score or end game
            setCurrentScore(0);
            setClickedCards([]);
        } else {
            // new card → increase score
            setClickedCards((prev) => [...prev, id]);
            setCurrentScore((prev) => prev + 1);
            setBestScore((prev) => Math.max(prev, score + 1));
        }
    };

    useEffect(() => {
        if (bestScore >= 10 || score >= 10) {
            changeLimit();
        }
    }, [score]);

    return (
        <>
            <h1 id="game-title">MEMORY CARD GAME</h1>
            <Score current={score} best={bestScore} />
            <CardList limit={limit} onCardClick={handleCardClick} />
        </>
    );
}

export default App;
