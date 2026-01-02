import { colors } from "../config/colors";
import {
  Home,
  Package,
  Users,
  Tag,
  DollarSign,
  Receipt,
  Utensils,
  MessageSquare,
  LogOut,
  X
} from "lucide-react";

export default function Sidebar({
  isOpen,
  toggleSidebar,
  currentPage,
  setCurrentPage,
  onLogout
}) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "meal-category", label: "Meal Category", icon: Package },
    { id: "tax", label: "Tax", icon: DollarSign },
    { id: "coupon", label: "Coupon", icon: Receipt },
    { id: "tags", label: "Tags", icon: Tag },
    { id: "kitchens", label: "Kitchens", icon: Utensils },
    { id: "users", label: "Users", icon: Users },
    { id: "support", label: "Support", icon: MessageSquare }
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    if (window.innerWidth < 1024) {
      toggleSidebar();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed lg:static inset-y-0 left-0 w-64 transform transition-transform duration-300 ease-in-out z-30 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
        style={{ backgroundColor: colors.primary }}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div
            className="p-6 border-b"
            style={{ borderColor: colors.primaryDark }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: colors.primaryLight }}
                >
                  <Utensils size={24} style={{ color: colors.primary }} />
                </div>
                <h2 className="text-xl font-bold text-white">Chef Nanny</h2>
              </div>
              <button onClick={toggleSidebar} className="lg:hidden text-white">
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all w-full text-left ${
                    isActive
                      ? "text-white font-semibold"
                      : "text-green-100 hover:text-white"
                  }`}
                  style={{
                    backgroundColor: isActive
                      ? colors.primaryDark
                      : "transparent"
                  }}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div
            className="p-4 border-t"
            style={{ borderColor: colors.primaryDark }}
          >
            <button
              onClick={onLogout}
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-green-100 hover:text-white transition-all w-full hover:bg-red-600"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
