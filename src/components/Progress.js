function Progress({ numQustions, index, points, maxPossiblePoints, answer }) {
    return (
        <header className="progress">
            <progress max={numQustions} value={index + Number(answer !== null)} />

            <p>Questions <strong>{index + 1}</strong>/{numQustions}</p>
            <p> <strong>{points}</strong>/{maxPossiblePoints}</p>
        </header>
    )
}

export default Progress
