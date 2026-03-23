export const demoUser = { id: 'demo-001', email: 'demo@narrativeviz.ai', role: 'pro' }

export const demoReports = [
  {
    id: 'r-001', fileName: 'campaign_q1_2026.csv', fileSize: '245 KB', created_at: '2026-03-23T09:00:00Z',
    chartData: [
      { month: 'Ene', organic: 4200, paid: 3100, total: 7300 },
      { month: 'Feb', organic: 4800, paid: 3400, total: 8200 },
      { month: 'Mar', organic: 5600, paid: 4200, total: 9800 },
    ],
    narrative: `📊 **Análisis de Rendimiento Q1 2026 — Campaña de Marketing Digital**

**Resumen ejecutivo:** La campaña del primer trimestre muestra una tendencia de crecimiento sostenido y saludable, con un incremento acumulado del 34.2% en tráfico total.

**🟢 Hallazgos clave:**
- **Orgánico lidera el crecimiento**: El tráfico orgánico creció un 33.3% (de 4,200 a 5,600 sesiones), lo que indica que la estrategia SEO está dando resultados sólidos.
- **Paid sigue el ritmo**: Las campañas de pago crecieron un 35.5%, lo que sugiere una buena optimización del Quality Score y una segmentación acertada.
- **Ratio orgánico/paid**: Se mantiene un ratio saludable de 57/43, superando el benchmark del sector (50/50).

**⚠️ Puntos de atención:**
- El coste por adquisición (CPA) de paid no se incluye en el dataset. Se recomienda añadir esta métrica para el próximo análisis.
- Febrero fue el mes con menor crecimiento intermensual (+12.3%) — investigar si coincide con una pausa presupuestaria.

**📈 Recomendación:** Mantener la inversión actual en paid y duplicar la apuesta por contenido orgánico, que muestra un ROI inherentemente más alto a medio plazo.`,
  },
  {
    id: 'r-002', fileName: 'email_metrics_march.csv', fileSize: '89 KB', created_at: '2026-03-22T14:00:00Z',
    chartData: [
      { week: 'Sem 1', openRate: 28, clickRate: 4.2, unsubs: 12 },
      { week: 'Sem 2', openRate: 31, clickRate: 5.1, unsubs: 8 },
      { week: 'Sem 3', openRate: 34, clickRate: 6.3, unsubs: 5 },
      { week: 'Sem 4', openRate: 29, clickRate: 4.8, unsubs: 15 },
    ],
    narrative: `📧 **Análisis de Email Marketing — Marzo 2026**

**Resumen ejecutivo:** El rendimiento del email marketing fue positivo durante las tres primeras semanas, con una caída notable en la semana 4 que requiere atención.

**🟢 Tendencia positiva (Semanas 1-3):**
- Open rate: crecimiento lineal del 28% al 34% (+21.4%).
- Click rate: mejora del 50% (de 4.2% a 6.3%), señal de que el contenido y los CTAs son cada vez más relevantes.
- Unsubs en descenso: de 12 a 5, indicando mejor segmentación.

**🔴 Semana 4 — Alerta:**
- Open rate cayó al 29% (-14.7% vs semana 3).
- Unsubs se triplicaron (de 5 a 15).
- **Hipótesis**: El envío del jueves coincidió con una campaña promocional agresiva que pudo percibirse como spam. Revisar el contenido y frecuencia.

**📈 Recomendación:** Implementar A/B testing de subject lines y reducir la cadencia a 2 envíos/semana para recuperar engagement.`,
  },
]

export const demoStats = { totalReports: 12, csvsProcessed: 18, avgNarrativeTime: '3.2s', proExports: 7 }
