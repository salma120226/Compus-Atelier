import { useState, useEffect } from "react";

export default function Chrono() {
  const [secondes, setSecondes] = useState(0);

  useEffect(() => {
    console.log("Démarrage du chrono");
    const intervalle = setInterval(() => setSecondes((s) => s + 1), 1000);
    return () => {
      console.log("Nettoyage du chrono");
      clearInterval(intervalle);
    };
  }, []);

  return <p>Temps écoulé : {secondes} s</p>;
}