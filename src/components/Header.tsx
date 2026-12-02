import { useState, type SetStateAction } from "react";
import logo from "../assets/Group 40071.svg";
import { Link } from "react-router";
const Header = () => {
  const [activeMenu, setActiveMenu] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);

  // Dynamic Navigation Items
  const navItems = [
    { id: 1, name: "Home", link: "/" },
    { id: 2, name: "Packages", link: "/packages" },
    { id: 3, name: "Testimonial", link: "/testimonial" },
    { id: 4, name: "Blog", link: "/blog" },
    { id: 5, name: "Contact", link: "/contact" },
  ];

  const handleMenuClick = (name: SetStateAction<string>) => {
    setActiveMenu(name);
    setMenuOpen(false);
  };
  return (
    <>
      <header className="w-full bg-white">
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-7 md:px-10">
          {/* Logo */}
          <Link to="/">
            <img
              src={logo}
              alt="Hero Travel"
              className="w-[210px] md:w-[218px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.link}
                  onClick={() => handleMenuClick(item.name)}
                  className={`text-[15px] transition-all duration-300 hover:text-[#FF5400] ${
                    activeMenu === item.name
                      ? "font-semibold text-[#FF5400]"
                      : "font-normal text-[#424247]"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-[#131318] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div
          className={`overflow-hidden transition-all duration-300 md:hidden ${
            menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="flex flex-col gap-5 px-6 pb-6">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.link}
                  onClick={() => handleMenuClick(item.name)}
                  className={`block text-sm transition-colors duration-300 ${
                    activeMenu === item.name
                      ? "font-semibold text-[#FF5400]"
                      : "text-[#424247]"
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
};

export default Header;
