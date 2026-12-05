import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import {
  History,
  RefreshCw,
} from 'lucide-react';
import { apiClient } from '../../services/apiClient.js';
import { ReportStatusHistory } from '../../types/index.js';
import { StatusBadge } from '../../components/common/StatusBadge.js';

export const RiwayatStatus: React.FC = () => {
  const [histories, setHistories] = useState<ReportStatusHistory[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHistories = async () => {
    setLoading(true);
    try {
      const data = await apiClient.getStatusHistory();
      setHistories(data);
    } catch (err) {
      console.error('Failed to load status histories', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistories();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#271F16] tracking-tight">Audit Trail Riwayat Status</h1>
          <p className="text-xs text-stone-500 mt-1">
            Rekam jejak kepatuhan SOP penanganan kasus dan mutasi status oleh tim berwenang.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchHistories}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white/80 border border-amber-200 text-[#271F16] hover:bg-white shadow-xs transition-colors self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 text-[#D97706] ${loading ? 'animate-spin' : ''}`} />
          <span>Muat Ulang</span>
        </button>
      </div>

      {/* Main Audit Trail Table */}
      <div className="rounded-3xl glass-panel overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-stone-500">
            <div className="w-8 h-8 border-4 border-[#F59E0B] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-xs">Memuat riwayat audit trail...</p>
          </div>
        ) : histories.length === 0 ? (
          <div className="p-12 text-center text-stone-400 space-y-2">
            <History className="w-12 h-12 text-amber-300 mx-auto" />
            <h4 className="text-base font-bold text-[#271F16]">Belum Ada Aktivitas Audit</h4>
            <p className="text-xs text-stone-500">
              Riwayat mutasi status akan tercatat otomatis setiap ada aksi perubahan status.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-yellow-100/65 border-b border-amber-200/70 text-amber-950 uppercase font-extrabold">
                <tr>
                  <th className="py-3.5 px-4">Waktu</th>
                  <th className="py-3.5 px-4">Kode Kasus</th>
                  <th className="py-3.5 px-4">Status Baru</th>
                  <th className="py-3.5 px-4">Pesan Transparan Publik</th>
                  <th className="py-3.5 px-4">Catatan Rahasia Internal</th>
                  <th className="py-3.5 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-900/10 font-medium text-stone-700">
                {histories.map((item) => (
                  <tr key={item.id} className="hover:bg-yellow-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-stone-500 whitespace-nowrap">
                      {new Date(item.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-[#271F16] whitespace-nowrap">
                      {item.tracking_code || 'N/A'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <StatusBadge status={item.new_status} size="sm" />
                    </td>
                    <td className="py-3.5 px-4 max-w-xs truncate text-stone-600">
                      {item.public_message ? (
                        <span>{item.public_message}</span>
                      ) : (
                        <span className="text-stone-400 italic">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 max-w-xs truncate">
                      {item.internal_note ? (
                        <span className="text-rose-700 bg-rose-50/90 border border-rose-200 px-2 py-0.5 rounded-md font-mono text-[11px]">
                          {item.internal_note}
                        </span>
                      ) : (
                        <span className="text-stone-400 italic">-</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <Link
                        to={`/admin/laporan/${item.report_id}`}
                        className="px-3 py-1 rounded-lg bg-white/85 border border-amber-200 hover:bg-yellow-200/80 text-[#271F16] font-bold transition-colors inline-block"
                      >
                        Kasus
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
