import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Entete() {
  return (
    <>
      <img src={logo} alt="Logo Campus Ateliers" style={{ width: 60 }} />
      <h1>Campus Ateliers</h1>
      <nav>
        <NavLink to="/">Accueil</NavLink>{" "}
        <NavLink to="/ateliers">Ateliers</NavLink>{" "}
        <NavLink to="/inscriptions">Mes inscriptions</NavLink>
      </nav>
    </>
  );
}