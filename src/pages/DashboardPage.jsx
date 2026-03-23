import { Link } from 'react-router-dom'
import { demoStats, demoReports } from '../lib/demoData'
export default function DashboardPage() {
  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Tu centro de Data Storytelling con IA</p></div><Link to="/analyzer" className="btn-primary text-sm">📈 Analizar CSV</Link></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '📊', label: 'Reportes generados', value: demoStats.totalReports },
          { icon: '📁', label: 'CSVs procesados', value: demoStats.csvsProcessed },
          { icon: '⚡', label: 'Tiempo medio IA', value: demoStats.avgNarrativeTime },
          { icon: '📄', label: 'Exports PDF', value: demoStats.proExports, change: 'PRO' },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5"><div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-success/10 text-success">{s.change}</span>}</div><p className="text-2xl font-bold text-text-primary">{s.value}</p><p className="text-xs text-text-secondary mt-1">{s.label}</p></div>
        ))}
      </div>
      <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">📋 Últimos reportes</h2><div className="space-y-3">{demoReports.map((r) => (
        <div key={r.id} className="p-4 rounded-xl bg-surface-primary/50 border border-border-subtle"><div className="flex items-center justify-between"><div><h3 className="text-sm font-medium text-text-primary">📁 {r.fileName}</h3><div className="flex items-center gap-2 mt-1"><span className="badge badge-active text-xs">✅ Analizado</span><span className="text-xs text-text-muted">{r.fileSize}</span><span className="text-xs text-text-muted">{new Date(r.created_at).toLocaleDateString('es-ES')}</span></div></div><button className="btn-ghost text-xs">Ver reporte →</button></div></div>
      ))}</div></div>
    </div>
  )
}
