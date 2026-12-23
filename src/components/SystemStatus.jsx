import {
  Gauge,
  Clock,
  Database,
} from 'lucide-react';

import StatusBadge from './StatusBadge';

export default function SystemStatus({
  status,
  online,
  deviceId,
  lastUpdate,
  lastChecked,
}) {
  return (
    <div className="bottom-grid">
      <div className="info-card">
        <div className="card-heading">
          <Gauge size={20} />
          <h3>Status Sistem</h3>
        </div>

        <div className="status-row">
          <span>Kondisi sensor</span>
          <StatusBadge status={status} />
        </div>

        <div className="status-row">
          <span>Koneksi ESP32</span>
          <strong className={online ? 'text-green' : 'text-red'}>
            {online ? 'Online' : 'Offline'}
          </strong>
        </div>

        <div className="status-row">
          <span>Device ID</span>
          <strong>{deviceId}</strong>
        </div>

        <div className="status-row">
          <span>Database</span>
          <strong>Supabase</strong>
        </div>
      </div>

      <div className="info-card">
        <div className="card-heading">
          <Clock size={20} />
          <h3>Informasi Pembaruan</h3>
        </div>

        <div className="update-info">
          <p>Data sensor terakhir</p>
          <strong>{lastUpdate}</strong>
        </div>

        <div className="update-info">
          <p>Terakhir diperiksa dashboard</p>
          <strong>{lastChecked}</strong>
        </div>

        <div className="update-info">
          <p>Interval pembaruan</p>
          <strong>5 detik</strong>
        </div>
      </div>
    </div>
  );
}