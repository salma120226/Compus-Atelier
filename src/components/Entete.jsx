import logo from "../assets/logo.png";

export default function Entete() {
  return (
    <>
      <img src={logo} alt="Logo Campus Ateliers" style={{ width: 60 }} />
      <h1>Campus Ateliers</h1>
      <h2>Ateliers proposés</h2>
    </>
  );
}