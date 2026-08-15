import { useEffect, useState } from "react";
import "./App.css";

function shuffleCards(cardsArray) {
  return [...cardsArray].sort(() => Math.random() - 0.5);
}
function App() {
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchCards() {
      const ids = [1, 4, 7, 25, 39, 52]; // pick 6 Pokémon ids, or randomize
      const promises = ids.map((id) =>
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) =>
          res.json(),
        ),
      );
      const results = await Promise.all(promises);
      const newCards = results.map((pokemon) => ({
        id: pokemon.id,
        content: pokemon.sprites.other["official-artwork"].front_default,
        name: pokemon.name,
        isClicked: false,
      }));
      setCards(shuffleCards(newCards));
      setIsLoading(false);
    }
    fetchCards();
  }, []);

  function handleClickedid(id) {
    /* card is clicked for the first time*/
    const clickedCard = cards.find((card) => card.id === id);
    if (clickedCard.isClicked === false) {
      setCards((prevCards) =>
        shuffleCards(
          prevCards.map((card) =>
            card.id === id ? { ...card, isClicked: true } : card,
          ),
        ),
      );
      setScore(score + 1);
    } else {
      const newBest = Math.max(score, bestScore);
      setBestScore(newBest);
      localStorage.setItem("bestScore", newBest);
      setScore(0);
      setCards((prevCards) =>
        shuffleCards(prevCards.map((card) => ({ ...card, isClicked: false }))),
      );
    }
  }

  return (
    <div className="app">
      <div className="app-glow" aria-hidden="true" />

      <header className="hero">
        <span className="eyebrow">Memory Match</span>
        <h1 className="title">Poké Memory</h1>
        <p className="subtitle">
          Click each Pokémon card once to score a point. Click one you've
          already found and your streak breaks! Clear the whole board without
          a repeat to be a Pokémon Master.
        </p>
      </header>

      <div className="score-board">
        <div className="score-pill score-current">
          <span className="score-icon">⭐</span>
          <span className="score-text">
            <span className="score-label">Score</span>
            <span className="score-value">{score}</span>
          </span>
        </div>
        <div className="score-pill score-best">
          <span className="score-icon">🏆</span>
          <span className="score-text">
            <span className="score-label">Best</span>
            <span className="score-value">{bestScore}</span>
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="loading">
          <span className="loading-ball" />
          <p>Catching Pokémon...</p>
        </div>
      ) : (
        <div className="card-grid">
          {cards.map((card, index) => (
            <div
              key={card.id}
              className="card"
              style={{ "--i": index }}
              onClick={() => handleClickedid(card.id)}
            >
              <div className="card-inner">
                <img src={card.content} alt={card.name} loading="lazy" />
              </div>
              <span className="card-name">{card.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
