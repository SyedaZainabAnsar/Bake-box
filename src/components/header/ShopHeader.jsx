
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function ShopHeader({ search, setSearch }) {
  return (
    <header className="shop-header">
      <Logo />

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <NavLinks />
    </header>
  );
}

export default ShopHeader;
