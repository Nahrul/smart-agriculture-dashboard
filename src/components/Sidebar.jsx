
import {
  LayoutDashboard,
  Activity,
  History,
  Server,
  Settings,
  Sprout,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const menus = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "monitoring", label: "Monitoring Sensor", icon: Activity },
  { id: "history", label: "Riwayat Data", icon: History },
  { id: "system", label: "Informasi Sistem", icon: Server },
  { id: "settings", label: "Pengaturan", icon: Settings },
];

export default function Sidebar({ activePage, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Sprout size={24} />
        </div>

        {!collapsed && (
          <div>
            <h2>Smart Agriculture</h2>
            <span>Monitoring System</span>
          </div>
        )}
      </div>

      <div className="sidebar-menu">
        {!collapsed && <p className="menu-heading">MENU UTAMA</p>}

        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <button
              key={menu.id}
              type="button"
              className={`sidebar-link ${
                activePage === menu.id ? "active" : ""
              }`}
              onClick={() => onNavigate(menu.id)}
              title={collapsed ? menu.label : ""}
            >
              <Icon size={19} />
              {!collapsed && <span>{menu.label}</span>}
            </button>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <button
          type="button"
          className="collapse-button"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
          {!collapsed && <span>Ciutkan Sidebar</span>}
        </button>
      </div>
    </aside>
  );
}
