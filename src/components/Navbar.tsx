import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const handleNavClick = (id: string) => {
    if (!isHome) return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B0F17]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          to="/"
          className="text-sm font-semibold tracking-tight text-[#F8FAFC] transition-colors hover:text-[#38BDF8]"
        >
          Ghifary Roosfadhila
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-[#94A3B8]">
          {isHome ? (
            <>
              <button
                type="button"
                onClick={() => handleNavClick('projects')}
                className="cursor-pointer transition-colors hover:text-[#F8FAFC]"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('about')}
                className="cursor-pointer transition-colors hover:text-[#F8FAFC]"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="cursor-pointer transition-colors hover:text-[#F8FAFC]"
              >
                Contact
              </button>
            </>
          ) : (
            <>
              <Link to="/#projects" className="transition-colors hover:text-[#F8FAFC]">
                Projects
              </Link>
              <Link to="/#about" className="transition-colors hover:text-[#F8FAFC]">
                About
              </Link>
              <Link to="/#contact" className="transition-colors hover:text-[#F8FAFC]">
                Contact
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
