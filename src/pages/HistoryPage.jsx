import { demoReports } from '../lib/demoData'
export default function HistoryPage() {
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Reportes</h1><p className="text-sm text-text-secondary mt-1">Historial de análisis generados</p></div>
      <div className="space-y-4">{demoReports.map((r) => (
        <div key={r.id} className="glass p-6">
          <div className="flex items-center justify-between mb-3"><div><h3 className="text-sm font-bold text-text-primary">📁 {r.fileName}</h3><div className="flex items-center gap-2 mt-1"><span className="badge badge-active text-xs">✅ Analizado</span><span className="text-xs text-text-muted">{r.fileSize}</span><span className="text-xs text-text-muted">{new Date(r.created_at).toLocaleDateString('es-ES')}</span></div></div><button onClick={() => navigator.clipboard.writeText(r.narrative)} className="btn-secondary text-xs">📋 Copiar</button></div>
          <div className="p-4 rounded-xl bg-white/5 border border-border-subtle"><p className="text-xs text-text-primary whitespace-pre-line line-clamp-6">{r.narrative}</p></div>
        </div>
      ))}</div>
    </div>
  )
}
