import { colors } from "../config/colors";
import { Menu, Users } from "lucide-react";
export default function Topbar({ toggleSidebar }) {
  return (
    <div 
      className="h-16 shadow-sm flex items-center justify-between px-6"
      style={{ backgroundColor: colors.card }}
    >
      <button 
        onClick={toggleSidebar}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
        style={{ color: colors.textDark }}
      >
        <Menu size={24} />
      </button>
      
      <div className="flex-1" />
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.primaryLight }}>
            <Users size={20} style={{ color: colors.primary }} />
          </div>
          <div className="hidden md:block">
            <p className="font-semibold" style={{ color: colors.textDark }}>Admin User</p>
            <p className="text-sm" style={{ color: colors.textLight }}>admin@example.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

