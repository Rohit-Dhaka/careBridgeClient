import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const Navbar = () => {
  const [show, setShow] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Doctors", path: "/doctors" },
    {
      name: "Services",
      path: "/services",
      dropdown: [
        { name: "Book Appointment", path: "/book-appointment" },
        { name: "Lab Tests", path: "/lab-tests" },
        { name: "Health Checkup", path: "/health-checkup" },
        { name: "Pharmacy", path: "/pharmacy" },
        { name: "Emergency Care", path: "/emergency-care" },
      ],
    },
    { name: "Appointments", path: "/appointments" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="py-4 shadow">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">

          <Link to="/" className="text-2xl font-bold text-[#0EBE7F]">
            CareBridge
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">

            <ul className="flex gap-8">

              {navLinks.map((item, i) => (
                <li key={i} className="relative group">

                  <NavLink
                    to={item.path}
                    className="flex items-center  gap-1 font-medium hover:text-[#0EBE7F]"
                  >
                    {item.name}

                    {item.dropdown && (
                      <ChevronDown
                        size={16}
                        className="transition-transform duration-300 group-hover:rotate-180"
                      />
                    )}
                  </NavLink>

                  {item.dropdown && (
                    <div className="absolute left-1/2 -translate-x-1/2 mt-3 w-52 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">

                      {item.dropdown.map((dropItem, index) => (
                        <Link
                          key={index}
                          to={dropItem.path}
                          className="block px-4 py-3 hover:bg-[#0EBE7F] hover:text-white transition"
                        >
                          {dropItem.name}
                        </Link>
                      ))}

                    </div>
                  )}

                </li>
              ))}

            </ul>

            <Link
              to="/login"
              className="bg-[#0EBE7F] text-white px-5 py-2 rounded-lg "
            >
              Login
            </Link>

          </div>

          {/* Mobile Menu */}
          {show && (
            <div className="fixed inset-0 bg-white z-40 flex flex-col justify-center items-center lg:hidden">

              <ul className="flex flex-col gap-6 text-xl items-center">

                {navLinks.map((item, i) => (
                  <li key={i}>
                    <NavLink
                      to={item.path}
                      onClick={() => setShow(false)}
                      className="flex items-center gap-2"
                    >
                      {item.name}
                      {item.dropdown && <ChevronDown size={18} />}
                    </NavLink>
                  </li>
                ))}

              </ul>

              <Link
                to="/login"
                onClick={() => setShow(false)}
                className="mt-8 bg-[#0EBE7F] text-white px-6 py-2 rounded-lg"
              >
                Login
              </Link>

            </div>
          )}

          {/* Hamburger */}
          <div
            className="lg:hidden flex flex-col gap-[6px] cursor-pointer z-50"
            onClick={() => setShow(!show)}
          >
            <span
              className={`w-7 h-[3px] bg-black rounded duration-300 ${
                show ? "rotate-45 translate-y-[9px]" : ""
              }`}
            />

            <span
              className={`w-7 h-[3px] bg-black rounded duration-300 ${
                show ? "opacity-0" : ""
              }`}
            />

            <span
              className={`w-7 h-[3px] bg-black rounded duration-300 ${
                show ? "-rotate-45 -translate-y-[9px]" : ""
              }`}
            />
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;