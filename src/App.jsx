
import { useCallback, useEffect, useState } from 'react';

import {
  Droplets,
  Thermometer,
  Cloud,
  Power,
  RefreshCw,
  Wifi,
  WifiOff,
  Sprout,
  Activity,
  History,
  Server,
  Settings,
  CalendarClock,
  Database,
} from 'lucide-react';

import { supabase } from './lib/supabase';

import Sidebar from './components/Sidebar';
import SensorCard from './components/SensorCard';
import StatusBadge from './components/StatusBadge';
import SensorChart from './components/SensorChart';
import SystemStatus from './components/SystemStatus';
import SensorHistory from './components/SensorHistory';

const DEVICE_ID = 'ESP32-01';
const REFRESH_INTERVAL = 5000;
const ONLINE_THRESHOLD = 90000;

const PAGE_INFO = {
  dashboard: {
    title: 'Dashboard Overview',
    breadcrumb: 'Monitoring / Dashboard',
  },
  monitoring: {
    title: 'Monitoring Sensor',
    breadcrumb: 'Monitoring / Sensor',
  },
  history: {
    title: 'Riwayat Data',
    breadcrumb: 'Monitoring / Riwayat Data',
  },
  system: {
    title: 'Informasi Sistem',
    breadcrumb: 'Monitoring / Sistem',
  },
  settings: {
    title: 'Pengaturan',
    breadcrumb: 'Monitoring / Pengaturan',
  },
};

function formatValue(value, suffix = '') {
  if (value === null || value === undefined) return '--';
  return `${Number(value).toFixed(1)}${suffix}`;
}

function formatTime(value) {
  if (!value) return '--';

  return new Date(value).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="chart-card">
      <div style={{
        padding: '45px 20px',
        textAlign: 'center',
      }}>
        <Icon size={42} style={{
          marginBottom: 15,
          opacity: 0.5,
        }} />
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastChecked, setLastChecked] = useState(null);
  const [now, setNow] = useState(Date.now());

  const fetchSensorData = useCallback(async () => {
    try {
      setError('');

      const [latestResult, historyResult] = await Promise.all([
        supabase
          .from('sensor_readings')
          .select('*')
          .eq('device_id', DEVICE_ID)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle(),

        supabase
          .from('sensor_readings')
          .select(
            'id, soil_moisture, temperature, humidity, status, pump_simulation, created_at'
          )
          .eq('device_id', DEVICE_ID)
          .order('created_at', { ascending: false })
          .limit(30),
      ]);

      if (latestResult.error) throw latestResult.error;
      if (historyResult.error) throw historyResult.error;

      setLatest(latestResult.data || null);

      const formattedHistory = (historyResult.data || [])
        .reverse()
        .map((item) => ({
          ...item,
          time: new Date(item.created_at).toLocaleTimeString(
            'id-ID',
            {
              hour: '2-digit',
              minute: '2-digit',
            }
          ),
        }));

      setHistory(formattedHistory);
      setLastChecked(Date.now());

    } catch (err) {
      console.error(err);
      setError(err.message || 'Gagal mengambil data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSensorData();

    const dataInterval = setInterval(
      fetchSensorData,
      REFRESH_INTERVAL
    );

    const clockInterval = setInterval(
      () => setNow(Date.now()),
      1000
    );

    return () => {
      clearInterval(dataInterval);
      clearInterval(clockInterval);
    };
  }, [fetchSensorData]);

  const sensorTimestamp = latest?.created_at
    ? new Date(latest.created_at).getTime()
    : null;

  const isOnline =
    sensorTimestamp !== null &&
    now - sensorTimestamp <= ONLINE_THRESHOLD;

  const status = latest?.status || null;

  const page = PAGE_INFO[activePage] || PAGE_INFO.dashboard;

  function renderDashboard() {
    return (
      <>
        <section className="welcome-panel">
          <div>
            <p className="welcome-label">
              SMART AGRICULTURE SYSTEM
            </p>

            <h2>Selamat datang di AgroMonitor</h2>

            <p>
              Pantau kondisi lingkungan tanaman secara otomatis.
            </p>
          </div>

          <div className="welcome-icon">
            <Sprout size={72} strokeWidth={1.3} />
          </div>
        </section>

        <section className="section-heading">
          <div>
            <h2>Parameter Lingkungan</h2>
            <p>Data sensor terbaru dari ESP32</p>
          </div>

          <StatusBadge status={status} />
        </section>

        <section className="sensor-grid">
          <SensorCard
            title="Soil Moisture"
            value={formatValue(latest?.soil_moisture)}
            unit="%"
            description="Kelembapan tanah"
            icon={Droplets}
            color="blue"
          />

          <SensorCard
            title="Temperature"
            value={formatValue(latest?.temperature)}
            unit="°C"
            description="Suhu udara"
            icon={Thermometer}
            color="orange"
          />

          <SensorCard
            title="Air Humidity"
            value={formatValue(latest?.humidity)}
            unit="%"
            description="Kelembapan udara"
            icon={Cloud}
            color="cyan"
          />

          <SensorCard
            title="Pump Simulation"
            value={
              latest
                ? latest.pump_simulation
                  ? 'ON'
                  : 'OFF'
                : '--'
            }
            unit=""
            description="Status simulasi pompa"
            icon={Power}
            color="green"
          />
        </section>

        <section className="section-heading">
          <div>
            <h2>Grafik Monitoring</h2>
            <p>Riwayat 30 pembacaan sensor terakhir</p>
          </div>

          <span className="chart-label">
            <span className="chart-dot" />
            Soil Moisture
          </span>
        </section>

        <section className="chart-card">
          <SensorChart data={history} />
        </section>

        <section className="section-heading">
          <div>
            <h2>Informasi Sistem</h2>
            <p>Status perangkat dan pembaruan data</p>
          </div>
        </section>

        <SystemStatus
          status={status}
          online={isOnline}
          deviceId={DEVICE_ID}
          lastUpdate={formatTime(latest?.created_at)}
          lastChecked={formatTime(lastChecked)}
        />
      </>
    );
  }

  function renderMonitoring() {
    return (
      <>
        <section className="section-heading">
          <div>
            <h2>Monitoring Sensor</h2>
            <p>Pembacaan parameter lingkungan terkini.</p>
          </div>
          <StatusBadge status={status} />
        </section>

        <section className="sensor-grid">
          <SensorCard
            title="Soil Moisture"
            value={formatValue(latest?.soil_moisture)}
            unit="%"
            description="Kelembapan tanah"
            icon={Droplets}
            color="blue"
          />

          <SensorCard
            title="Temperature"
            value={formatValue(latest?.temperature)}
            unit="°C"
            description="Suhu udara"
            icon={Thermometer}
            color="orange"
          />

          <SensorCard
            title="Air Humidity"
            value={formatValue(latest?.humidity)}
            unit="%"
            description="Kelembapan udara"
            icon={Cloud}
            color="cyan"
          />

          <SensorCard
            title="Pump Simulation"
            value={
              latest
                ? latest.pump_simulation ? 'ON' : 'OFF'
                : '--'
            }
            description="Status simulasi pompa"
            icon={Power}
            color="green"
          />
        </section>

        <section className="section-heading">
          <div>
            <h2>Grafik Sensor</h2>
            <p>30 pembacaan sensor terakhir.</p>
          </div>
        </section>

        <section className="chart-card">
          <SensorChart data={history} />
        </section>
      </>
    );
  }

  function renderHistory() {
    return (
      <>
        <section className="section-heading">
          <div>
            <h2>Riwayat Pembacaan Sensor</h2>
            <p>Data yang tersimpan di Supabase.</p>
          </div>
          <span className="chart-label">
            <Database size={16} />
            {history.length} data
          </span>
        </section>

        <SensorHistory data={history} />
      </>
    );
  }

  function renderSystem() {
    return (
      <>
        <section className="section-heading">
          <div>
            <h2>Status Perangkat</h2>
            <p>Informasi koneksi dan kondisi sistem.</p>
          </div>
          <StatusBadge status={status} />
        </section>

        <SystemStatus
          status={status}
          online={isOnline}
          deviceId={DEVICE_ID}
          lastUpdate={formatTime(latest?.created_at)}
          lastChecked={formatTime(lastChecked)}
        />

        <section className="section-heading">
          <div>
            <h2>Detail Koneksi</h2>
            <p>Informasi perangkat monitoring.</p>
          </div>
        </section>

        <div className="chart-card" style={{ padding: 24 }}>
          <p><strong>Device ID:</strong> {DEVICE_ID}</p>
          <p><strong>Status ESP32:</strong> {isOnline ? 'Online' : 'Offline'}</p>
          <p><strong>Database:</strong> Supabase</p>
          <p><strong>Tabel:</strong> sensor_readings</p>
          <p><strong>Interval pembaruan:</strong> 5 detik</p>
          <p><strong>Terakhir diperiksa:</strong> {formatTime(lastChecked)}</p>
        </div>
      </>
    );
  }

  function renderSettings() {
    return (
      <>
        <section className="section-heading">
          <div>
            <h2>Pengaturan Sistem</h2>
            <p>Informasi konfigurasi dashboard.</p>
          </div>
        </section>

        <div className="chart-card" style={{ padding: 24 }}>
          <h3>Konfigurasi Perangkat</h3>
          <p>Device ID: <strong>{DEVICE_ID}</strong></p>
          <p>Sumber database: <strong>Supabase</strong></p>
          <p>Tabel database: <strong>sensor_readings</strong></p>

          <hr style={{ margin: '20px 0', opacity: 0.2 }} />

          <h3>Konfigurasi Monitoring</h3>
          <p>Interval pengambilan data: 5 detik</p>
          <p>Batas waktu status online: 90 detik</p>

          <hr style={{ margin: '20px 0', opacity: 0.2 }} />

          <p>
            Dashboard ini menggunakan mode monitoring saja.
            Tidak tersedia kontrol jarak jauh untuk pompa atau
            perangkat ESP32.
          </p>
        </div>
      </>
    );
  }

  function renderPage() {
    switch (activePage) {
      case 'dashboard':
        return renderDashboard();
      case 'monitoring':
        return renderMonitoring();
      case 'history':
        return renderHistory();
      case 'system':
        return renderSystem();
      case 'settings':
        return renderSettings();
      default:
        return renderDashboard();
    }
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">{page.breadcrumb}</p>
            <h1>{page.title}</h1>
          </div>

          <div className="topbar-right">
            <div className="connection">
              {isOnline ? (
                <Wifi size={17} />
              ) : (
                <WifiOff size={17} />
              )}

              <span>
                {isOnline ? 'ESP32 Online' : 'ESP32 Offline'}
              </span>
            </div>

            <button
              className="refresh-button"
              onClick={fetchSensorData}
              disabled={loading}
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>
        </header>

        {error && (
          <div className="error-banner">
            <WifiOff size={18} />
            <div>
              <strong>Gagal mengambil data</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {loading && !latest ? (
          <EmptyState
            icon={Activity}
            title="Memuat data sensor..."
            description="Sedang mengambil data dari Supabase."
          />
        ) : !latest && !error ? (
          <EmptyState
            icon={Database}
            title="Belum ada data sensor"
            description="Belum ditemukan data untuk ESP32-01."
          />
        ) : (
          renderPage()
        )}

        <footer className="footer">
          <span>AgroMonitor · Smart Agriculture IoT</span>
          <span>{DEVICE_ID} · Supabase</span>
        </footer>
      </main>
    </div>
  );
}
