AUTHEUR : NAMSA NKOA GUERSHOM

// ANALYSE CRITIQUE
//
// 1. Pourquoi on ne modifie jamais directement une variable en React ?
//    Si on modifie directement une variable, React ne sait pas
//    qu'il y a eu un changement et ne met pas à jour l'interface.
//    Seul setState prévient React qu'il doit re-rendre le composant.
//
// 2. Pourquoi setState déclenche un re-render ?
//    setState signale à React qu'une valeur a changé.
//    React compare l'ancien et le nouvel état, puis met à jour
//    uniquement les parties de l'interface qui ont changé.
//
// 3. Différence entre state et variable normale ?
//    Une variable normale disparaît à chaque re-render.
//    Un state est mémorisé par React entre chaque re-render —
//    sa valeur persiste tant que le composant est affiché.

import { useState, useEffect } from "react";

function App() {

  // Les 3 états
  const [heartRate, setHeartRate] = useState(70);
  const [isCritical, setIsCritical] = useState(false);
  const [temperature, setTemperature] = useState(37);

  // Bonus — useEffect pour afficher dans la console
  useEffect(() => {
    console.log("Fréquence cardiaque changée : " + heartRate + " bpm");
  }, [heartRate]);

  // Fonction Reset
  const reset = () => {
    setHeartRate(70);
    setIsCritical(false);
    setTemperature(37);
  };

  return (
    <div style={{
      backgroundColor: isCritical ? "red" : "white",
      padding: "20px"
    }}>
      <h1>🏥 Patient Monitor</h1>

      {/* Fréquence cardiaque */}
      <h2>❤️ Fréquence cardiaque : {heartRate} bpm</h2>
      <button onClick={() => {
        if (heartRate > 0) setHeartRate(heartRate - 1);
      }}>
        [ - ]
      </button>
      <button onClick={() => setHeartRate(heartRate + 1)}>
        [ + ]
      </button>

      {/* Alerte fréquence haute */}
      {heartRate > 100 && <p>⚠️ High Heart Rate !</p>}

      {/* Statut critique */}
      <h2>Statut : {isCritical ? "🔴 Critical" : "🟢 Stable"}</h2>
      <button onClick={() => setIsCritical(!isCritical)}>
        Basculer en {isCritical ? "Stable" : "Critical"}
      </button>

      {/* Alerte urgence */}
      {isCritical && <p>🚨 Emergency Mode Activated !</p>}

      {/* Température - Bonus */}
      <h2>🌡️ Température : {temperature}°C</h2>
      <button onClick={() => {
        if (temperature > 0) setTemperature(temperature - 1);
      }}>
        [ - ]
      </button>
      <button onClick={() => setTemperature(temperature + 1)}>
        [ + ]
      </button>

      {/* Alerte fièvre - Bonus */}
      {temperature > 39 && <p>🔥 Fever Alert !</p>}

      {/* Bouton Reset - Bonus */}
      <br /><br />
      <button onClick={reset}>
        🔄 Reset
      </button>

    </div>
  );
}

export default App;
