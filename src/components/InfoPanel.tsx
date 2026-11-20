
import "./InfoPanel.Module.css";

function InfoPanel({
  date = "Dienstag, 22. September 2026",
  time = "08:39",
  children = "Adaptiere Deine Komponenten. Füge Parameter hinzu, die du hineinschicken kannst!",
  showDivider = true,
  className = "",
}) {
  return (
    <section className={`info-panel ${className}`}>
      <div className="info-panel__meta">
        <span>{date}</span>
        <span>{time}</span>
      </div>

      {showDivider && (
        <div className="info-panel__divider" />
      )}

      <div className="info-panel__content">
        {children}
      </div>
    </section>
  );
}

export default InfoPanel;
