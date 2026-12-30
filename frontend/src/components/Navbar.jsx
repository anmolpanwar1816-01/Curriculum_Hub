
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  CalendarDays,
  MessageSquare,
  GraduationCap,
  Users,
  Bot,
  LogIn,
  Menu,
  X
} from 'lucide-react';

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Curriculum', path: '/curriculum', icon: BookOpen },
    { name: 'Academic Progress', path: '/progress', icon: TrendingUp },
    { name: 'Academic Planner', path: '/planner', icon: CalendarDays },
    { name: 'Student Complaints', path: '/complaints', icon: MessageSquare },
    { name: 'Faculty Management', path: '/faculty', icon: GraduationCap },
    { name: 'Role Dashboard', path: '/roles', icon: Users },
    { name: 'AI Assistant', path: '/ai-assistant', icon: Bot },
    { name: 'Login', path: '/login', icon: LogIn }
  ];

  return (
    <>
      <button
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setOpen(!open)}
        
        className="fixed top-4 left-4 z-50 rounded-lg bg-gray-900 p-2 text-white md:hidden"
      >
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`fixed left-0 top-0 z-40 h-screen w-64 overflow-y-auto bg-gray-900 text-white transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0`}>

        <h1 className="border-b border-gray-700 px-5 py-6 text-xl font-bold text-blue-400">
          Campus Curriculum Hub
        </h1>

        <nav aria-label="Main navigation" className="mt-4 space-y-2 px-3">          
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                  }`
                }
              >
                <Icon size={20} />
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        />
      )}
    </>
  );
}

export default Navbar;

