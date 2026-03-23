import { useState } from 'react'
import { demoReports } from '../lib/demoData'

export default function AnalyzerPage() {
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [report, setReport] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleAnalyze = async () => {
    setLoading(true); setReport(null)
    await new Promise(r => setTimeout(r, 3000 + Math.random() * 2000))
    setReport(demoReports[0])
    setLoading(false)
  }

  const handleCopy = () => { navigator.clipboard.writeText(report.narrative); setCopied(true); setTimeout(() => setCopied(false), 2000) }

  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">📈 Analizar CSV</h1><p className="text-sm text-text-secondary mt-1">Sube tu dataset de marketing y obtén gráficos + narrativa ejecutiva</p></div>

      {!report && !loading && (
        <div className={`glass p-12 text-center transition-all ${dragging ? 'border-prosoftom-red bg-prosoftom-red/5' : ''}`} onDragOver={(e) => { e.preventDefault(); setDragging(true) }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); handleAnalyze() }}>
          <div className="empty-state">
            <div className="text-5xl mb-4 opacity-50">📁</div>
            <div className="empty-state-title">{dragging ? 'Suelta tu archivo aquí' : 'Arrastra tu CSV de marketing aquí'}</div>
            <div className="empty-state-description mb-6">Acepta archivos .csv de hasta 5MB con métricas de campañas, SEO, email marketing o redes sociales.</div>
            <button onClick={handleAnalyze} className="btn-primary text-sm">📊 Usar dataset de ejemplo</button>
            <p className="text-[0.65rem] text-text-muted mt-3">O haz clic para seleccionar un archivo desde tu equipo</p>
          </div>
        </div>
      )}

      {loading && (
        <div className="glass p-8 space-y-4 animate-pulse">
          <div className="flex items-center gap-3 mb-2"><div className="w-8 h-8 rounded-lg bg-prosoftom-red/20 flex items-center justify-center"><span>📊</span></div><div className="skeleton h-5 w-48" /></div>
          <div className="grid grid-cols-2 gap-4"><div className="skeleton h-40 rounded-xl" /><div className="skeleton h-40 rounded-xl" /></div>
          <div className="skeleton h-4 w-full" /><div className="skeleton h-4 w-5/6" /><div className="skeleton h-4 w-4/6" />
          <p className="text-sm text-text-muted text-center mt-4 animate-fade-in">🧠 Analizando métricas con IA... Generando gráficos y narrativa ejecutiva.</p>
        </div>
      )}

      {report && !loading && (
        <div className="animate-fade-in-up space-y-6">
          <div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="badge badge-active">✅ Analizado</span><span className="text-sm font-medium text-text-primary">{report.fileName}</span><span className="text-xs text-text-muted">{report.fileSize}</span></div><div className="flex gap-2"><button onClick={handleCopy} className={`btn-primary text-xs ${copied ? 'bg-success/80' : ''}`}>{copied ? '✅ Copiado!' : '📋 Copiar narrativa'}</button><button className="btn-secondary text-xs">📄 Exportar PDF</button></div></div>

          {/* Chart Visualization */}
          <div className="glass p-6">
            <h2 className="text-sm font-semibold text-text-primary mb-4">📊 Visualización de datos</h2>
            <div className="flex items-end gap-4 h-[200px] px-4">
              {report.chartData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex gap-1 items-end justify-center" style={{ height: '180px' }}>
                    <div className="flex-1 rounded-t-lg bg-success/70 transition-all" style={{ height: `${(d.organic / 10000) * 180}px` }} title={`Orgánico: ${d.organic}`} />
                    <div className="flex-1 rounded-t-lg bg-prosoftom-red/70 transition-all" style={{ height: `${(d.paid / 10000) * 180}px` }} title={`Paid: ${d.paid}`} />
                  </div>
                  <span className="text-xs text-text-muted">{d.month}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-4 mt-3"><div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-success/70" /><span className="text-xs text-text-muted">Orgánico</span></div><div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-prosoftom-red/70" /><span className="text-xs text-text-muted">Paid</span></div></div>
          </div>

          {/* AI Narrative */}
          <div className="glass p-6">
            <div className="flex items-center gap-2 mb-4"><span className="text-lg">🧠</span><h2 className="text-sm font-semibold text-text-primary">Narrativa ejecutiva (generada por IA)</h2></div>
            <div className="p-5 rounded-xl bg-white/5 border border-border-subtle"><p className="text-sm text-text-primary whitespace-pre-line leading-relaxed">{report.narrative}</p></div>
          </div>

          <button onClick={() => setReport(null)} className="btn-ghost text-sm">← Analizar otro CSV</button>
        </div>
      )}
    </div>
  )
}
