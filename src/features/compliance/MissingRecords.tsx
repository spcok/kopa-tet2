import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMissingRecordsData } from './useMissingRecordsData';
import { CheckCircle } from 'lucide-react';

export default function MissingRecords() {
  const alerts = useMissingRecordsData() || [];
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Missing Compliance Records</h1>
      <div className="bg-white rounded-xl shadow-sm border border-zinc-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-zinc-50 border-b border-zinc-200">
            <tr>
              <th className="p-4 font-semibold">Animal</th>
              <th className="p-4 font-semibold">Alert Type</th>
              <th className="p-4 font-semibold">Days Overdue</th>
              <th className="p-4 font-semibold">Severity</th>
              <th className="p-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {alerts.map((alert) => (
              <tr key={alert.id} className="border-b border-zinc-100 hover:bg-zinc-50">
                <td className="p-4">{alert.animal_name}</td>
                <td className="p-4">{alert.alert_type}</td>
                <td className="p-4">{alert.days_overdue}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    alert.severity === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {alert.severity}
                  </span>
                </td>
                <td className="p-4">
                  <button 
                    onClick={() => navigate(`/animals/${alert.animal_id}`)}
                    className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Resolve
                  </button>
                </td>
              </tr>
            ))}
            {alerts.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-zinc-500">
                  <CheckCircle className="w-12 h-12 mx-auto mb-2 text-emerald-500" />
                  All records up to date.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
