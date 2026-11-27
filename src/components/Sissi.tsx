import { useState } from "react";
import "../app.css";

function Sissi() {
  const [sissi1, setSissi1] = useState(false);
  const [sissi2, setSissi2] = useState(true);

  return (
    <div className="container">
      <div className="task">
        <h1>Titel: Sissi</h1>
        <p>Prio: Normal</p>

        <button onClick={() => setSissi1(!sissi1)}>
          {sissi1 ? "Complete ☺" : "Undo ☹"}
        </button>
      </div>

      <div className="task">
        <h1>Titel: Sissi.2</h1>
        <p>Prio: Dringlich</p>

        <button onClick={() => setSissi2(!sissi2)}>
          {sissi2 ? "Complete ☺" : "Undo ☹"}
        </button>
      </div>
    </div>
  );
}

export default Sissi;