
import InfoPanel from "./InfoPanel";

function App() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>Meine React-Komponenten</h1>

      {/* 1. Standardversion */}
      <InfoPanel />

      {/* 2. Eigene Werte über Props */}
      <InfoPanel
        date="Freitag, 23. Oktober 2026"
        time="15:30"
      >
        Willkommen in meiner React-Anwendung!
      </InfoPanel>

      {/* 3. Kompakte Version */}
      <InfoPanel
        date="Montag, 26. Oktober 2026"
        time="09:00"
        className="info-panel--compact"
      >
        Dies ist eine kompakte Informationsbox.
      </InfoPanel>

      {/* 4. Hervorgehobene Version */}
      <InfoPanel
        date="Dienstag, 27. Oktober 2026"
        time="12:00"
        className="info-panel--highlight"
      >
        Diese Box hat einen Hintergrund und einen Rahmen.
      </InfoPanel>

      {/* 5. Ohne Trennlinie */}
      <InfoPanel
        date="Mittwoch, 28. Oktober 2026"
        time="10:15"
        showDivider={false}
      >
        Hier wird keine Trennlinie angezeigt.
      </InfoPanel>
    </main>
  );
}

export default App;
