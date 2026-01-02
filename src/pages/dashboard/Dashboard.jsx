import { colors } from "../../config/colors";
import {  Package, Users,  Receipt, Utensils, } from 'lucide-react';


export default function Dashboard() {
  const stats = [
    { label: 'Total Kitchens', value: '0', icon: Utensils, color: colors.primary },
    { label: 'Total Users', value: '0', icon: Users, color: colors.accent },
    { label: 'Total Orders', value: '0', icon: Package, color: colors.warning },
    { label: 'Today Orders', value: '0', icon: Receipt, color: colors.error },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold" style={{ color: colors.textDark }}>Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
            style={{ backgroundColor: colors.card }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium mb-1" style={{ color: colors.textLight }}>
                  {stat.label}
                </p>
                <h2 className="text-3xl font-bold" style={{ color: colors.textDark }}>
                  {stat.value}
                </h2>
              </div>
              <div 
                className="p-3 rounded-lg"
                style={{ backgroundColor: stat.color + '20' }}
              >
                <stat.icon size={28} style={{ color: stat.color }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div className="p-6 rounded-lg shadow-sm" style={{ backgroundColor: colors.card }}>
        <h2 className="text-xl font-semibold mb-4" style={{ color: colors.textDark }}>
          Recent Orders
        </h2>
        <div className="text-center py-12">
          <Package size={48} style={{ color: colors.textLight }} className="mx-auto mb-4" />
          <p style={{ color: colors.textLight }}>No orders available</p>
        </div>
      </div>
    </div>
  );
}
