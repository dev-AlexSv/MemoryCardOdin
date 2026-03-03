import "../styles/score.css";

export function Score({ current, best }) {
    return (
        <div id="score-table">
            <div className="scores">
                <h2>Current</h2>
                <p>{current}</p>
            </div>
            <div className="scores">
                <h2>Best</h2>
                <p>{best}</p>
            </div>
        </div>
    );
}
