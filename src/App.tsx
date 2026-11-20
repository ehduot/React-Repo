
import React, { useState } from "react";
import "./App.css";

// TypeScript-Typ für unsere Karten
interface Card {
  id: number;
  name: string;
  description: string;
  image: string;
  count: number;
}

// Startdaten
const initialCards: Card[] = [
  {
    id: 1,
    name: "Bergsee",
    description: "Ein wunderschöner Bergsee",
    image: "https://picsum.photos/seed/mountainlake/400/600",
    count: 100,
  },
  {
    id: 2,
    name: "Wald",
    description: "Ein grüner Wald",
    image: "https://picsum.photos/seed/forestpath/400/600",
    count: 100,
  },
  {
    id: 3,
    name: "Küste",
    description: "Eine schöne Küstenlandschaft",
    image: "https://picsum.photos/seed/coastline/400/600",
    count: 100,
  },
];

function App() {

  const [cards, setCards] = useState<Card[]>(initialCards);

  const [showPopup, setShowPopup] = useState<boolean>(false);

  const [popupName, setPopupName] = useState<string>("");


  // Zähler reduzieren
  function countClick(id: number): void {

    const clickedCard = cards.find(card => card.id === id);

    if (!clickedCard || clickedCard.count === 0) {
      return;
    }

    setCards(oldCards =>
      oldCards.map(card =>
        card.id === id
          ? { ...card, count: card.count - 1 }
          : card
      )
    );

    if (clickedCard.count === 1) {
      setPopupName(clickedCard.name);
      setShowPopup(true);
    }
  }


  // Bild ändern
  function changeImage(
    id: number,
    event: React.ChangeEvent<HTMLInputElement>
  ): void {

    const file = event.target.files?.[0];

    if (!file) return;

    const imageURL = URL.createObjectURL(file);

    setCards(oldCards =>
      oldCards.map(card =>
        card.id === id
          ? { ...card, image: imageURL }
          : card
      )
    );

    event.target.value = "";
  }


  return (

    <div className="page">

      <h1>Willkommen</h1>

      <div className="container">

        {cards.map(card => (

          <div className="card" key={card.id}>

            <h3>{card.name}</h3>

            <img
              src={card.image}
              alt={card.name}
              onClick={() => countClick(card.id)}
            />

            <p>{card.description}</p>

            <div className="counter">
              Amount of clicks: {card.count}
            </div>

            <label className="change-image">

              Change image

              <input
                type="file"
                accept="image/*"
                onChange={event =>
                  changeImage(card.id, event)
                }
              />

            </label>

          </div>

        ))}

      </div>


      {/* Popup bei 0 */}

      {showPopup && (

        <div className="popup">

          <div className="popup-box">

            <h2>⚠️ ACHTUNG!</h2>

            <p>
              Der Zähler von {popupName} ist bei 0!
            </p>

            <p>
              System32 wird deinstalliert!
            </p>

            <p>
              Keine Sorge, das ist nur ein Scherz.
            </p>

            <button onClick={() => setShowPopup(false)}>
              OK
            </button>

          </div>

        </div>

      )}

    </div>

  );
}

export default App;
