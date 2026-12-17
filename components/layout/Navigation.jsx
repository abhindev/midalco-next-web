export default function Navigation(){
  return (
    <>
<nav id="nav" aria-label="Primary navigation"><a className="logo" href="#top">MIDALCO</a>
<div className="links"><a href="#windows">Windows</a><a href="#doors">Doors</a><a href="#profiles">Profile Systems</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a><a className="btn" href="#contact">Request quotation ↗</a><button id="bg" aria-expanded="false" aria-controls="menu">MENU</button></div></nav><div id="menu" role="dialog" aria-label="Menu"><a href="#windows">Windows</a><a href="#doors">Doors</a><a href="#profiles">Profile Systems</a><a href="#services">Services</a><a href="#about">About</a><a href="#contact">Contact</a></div>
    </>
  );
}
