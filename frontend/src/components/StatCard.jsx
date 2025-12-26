import React from 'react';

export default function StatCard({ icon, value, label, color = 'blue', trend = null }) {
  const colors = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600',
    red: 'from-red-500 to-red-600',
    yellow: 'from-yellow-500 to-yellow-600',
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    black: 'from-gray-800 to-black'
  };

  return (
    <div className="relative overflow-hidden rounded-2xl gradient-card hover:shadow-2xl transition-all transform hover:scale-105 group">
      <div className={`absolute inset-0 bg-gradient-to-br ${colors[color]} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
      
      <div className="relative p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${colors[color]} text-white shadow-lg transform group-hover:scale-110 transition-transform`}>
            {icon}
          </div>
          {trend && (
            <div className={`text-xs font-bold px-2 py-1 rounded-full ${
              trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {trend > 0 ? '+' : ''}{trend}%
            </div>
          )}
        </div>
        
        <div className="text-3xl font-black text-gray-800 mb-1">{value}</div>
        <div className="text-sm text-gray-600 font-semibold">{label}</div>
      </div>
      
      <div className={`h-1 bg-gradient-to-r ${colors[color]}`}></div>
    </div>
  );
}
