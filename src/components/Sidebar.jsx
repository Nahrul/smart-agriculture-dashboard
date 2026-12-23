
import {
  LayoutDashboard,
  Activity,
  History,
  Server,
  Settings,
  Sprout,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from 'lucide-react';

import { useState } from 'react';

const menus = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'monitoring', label: 'Monitoring Sensor', icon: Activity },
  { id: 'history', label: 'Riwayat Data', icon: History },
  { id: 'system', label: 'Informasi Sistem', icon: Server },
  { id: 'settings', label: 'Pengaturan', icon: Settings },
];

export default function Sidebar({ activePage, onNavigate }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavigate(page) {
    onNavigate(page);
    setMobileOpen(false);
  }

  return (
    <>
      {/* Tombol hamburger mobile */}
      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Overlay mobile */}
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
          aria-label="Tutup sidebar"
        />
      )}

      <aside
        className={[
          'sidebar',
          collapsed ? 'collapsed' : '',
          mobileOpen ? 'mobile-open' : '',
        ].filter(Boolean).join(' ')}
      >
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
          {!collapsed && (
            <p className="menu-heading">MENU UTAMA</p>
          )}

          {menus.map((menu) => {
            const Icon = menu.icon;

            return (
              <button
                key={menu.id}
                type="button"
                className={`sidebar-link ${
                  activePage === menu.id ? 'active' : ''
                }`}
                onClick={() => handleNavigate(menu.id)}
                title={collapsed ? menu.label : ''}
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
    </>
  );
}
