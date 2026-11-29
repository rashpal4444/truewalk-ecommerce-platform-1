function Navbar({ cartCount, onCartClick }) {
  return <nav className="navbar"><a className="brand" href="#top" aria-label="TRUEWALK home"><span className="brand-mark">T</span><span className="brand-word">TRUEWALK<small>BY ARJUN INTERNATIONAL</small></span></a><div className="nav-links"><a href="#collection">Collection</a><a href="#about">Our story</a><a href="#policies">Wholesale info</a><a href="#contact">Contact</a></div><button type="button" className="nav-cart" onClick={onCartClick}><span>Cart</span><b>{cartCount}</b></button></nav>
}
export default Navbar
