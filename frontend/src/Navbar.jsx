import { ChevronDown } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white text-navbar-foreground px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-1">
        <span className="text-xl font-bold">Tenant</span>
        <span className="bg-foreground text-navbar px-1.5 py-0.5 rounded text-sm font-bold">in</span>
      </div>
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="w-8 h-8 rounded-full bg-navbar-foreground/20 overflow-hidden flex items-center justify-center">
          <span className="text-sm font-medium">J</span>
        </div>
        <span className="text-sm font-medium">Jimmy</span>
        <ChevronDown size={16} />
      </div>
    </nav>
  );
};

export default Navbar;
