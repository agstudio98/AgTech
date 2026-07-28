import React from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, PackageCheck, Boxes, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useProductContext } from '../../context/ProductContext';
import { formatCurrency, formatPercent } from '../../utils/formatters';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export const MetricsOverview: React.FC = () => {
  const { metrics, products, orders } = useProductContext();

  // Mock Sales vs Profit timeline data
  const salesHistory = [
    { week: 'Semana 1', ventas: 185000, ganancia: 74000 },
    { week: 'Semana 2', ventas: 240000, ganancia: 96000 },
    { week: 'Semana 3', ventas: 310000, ganancia: 124000 },
    { week: 'Semana 4', ventas: metrics.totalSales, ganancia: metrics.totalProfit }
  ];

  // Top products dataset for Bar Chart
  const topProductsData = products.map((p) => ({
    name: ((p.name || (p as any).title) || 'Producto').split(' ').slice(0, 3).join(' '),
    stock: p.stock || 0,
    precio: p.price || 0,
    gananciaUnitaria: (p.price || 0) - ((p.costPrice || 0) + (p.shippingCost || 0))
  }));

  // Payment methods breakdown for Pie Chart
  const paymentBreakdownData = [
    { name: 'Transferencia Directa (-10%)', value: 45 },
    { name: 'Efectivo Contra Entrega', value: 30 },
    { name: 'Mercado Pago QR', value: 15 },
    { name: 'Tarjetas de Crédito', value: 10 }
  ];

  const PIE_COLORS = ['#0052FF', '#10B981', '#F59E0B', '#6366F1'];

  return (
    <div className="space-y-8 text-left">
      
      {/* Overview Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Métricas General y Performance
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Resumen consolidado de ventas, rentabilidad neta y rotación de stock.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 text-xs font-bold border border-emerald-500/20">
            ● Estado Tienda: Activa
          </span>
        </div>
      </div>

      {/* 4 KPI Summary Cards (Glassmorphism) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Ventas Totales */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass-panel p-5 rounded-2xl border-white/90 bg-white/80"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ventas Totales</span>
            <div className="w-10 h-10 rounded-xl bg-[#0052FF]/10 text-[#0052FF] flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {formatCurrency(metrics.totalSales)}
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600 font-bold">
            <ArrowUpRight className="w-4 h-4" />
            <span>+24.5% vs mes anterior</span>
          </div>
        </motion.div>

        {/* Card 2: Ganancia Neta Total */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="glass-panel p-5 rounded-2xl border-white/90 bg-white/80"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ganancia Neta</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-emerald-600">
            {formatCurrency(metrics.totalProfit)}
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-slate-500 font-semibold">
            <span>Margen neto promedio: 42.8%</span>
          </div>
        </motion.div>

        {/* Card 3: ROI Promedio */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="glass-panel p-5 rounded-2xl border-white/90 bg-white/80"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">ROI Promedio</span>
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
              <PackageCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {metrics.averageRoi.toFixed(1)}%
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-emerald-600 font-bold">
            <ArrowUpRight className="w-4 h-4" />
            <span>Retorno sobre inversión óptimo</span>
          </div>
        </motion.div>

        {/* Card 4: Costo de Inventario */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="glass-panel p-5 rounded-2xl border-white/90 bg-white/80"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Costo Inventario</span>
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold">
              <Boxes className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-extrabold text-slate-900">
            {formatCurrency(metrics.inventoryCost)}
          </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-slate-500 font-semibold">
            <span>{products.length} productos en catálogo</span>
          </div>
        </motion.div>

      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart 1: Ventas vs Ganancias (Area Chart) */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-3xl bg-white/80 border-white/90">
          <h3 className="text-lg font-bold text-slate-900 mb-1">
            Evolución de Ventas vs Ganancia Neta
          </h3>
          <p className="text-xs text-slate-500 mb-6">Comparativa semanal acumulada en Pesos Argentinos ($)</p>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesHistory}>
                <defs>
                  <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0052FF" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0052FF" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorGanancia" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="week" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} tickFormatter={(val) => `$${val / 1000}k`} />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val))}
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    borderColor: '#1E293B',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="ventas"
                  name="Ventas Totales ($)"
                  stroke="#0052FF"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorVentas)"
                />
                <Area
                  type="monotone"
                  dataKey="ganancia"
                  name="Ganancia Neta ($)"
                  stroke="#10B981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorGanancia)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Distribución por Medio de Pago (Pie Chart) */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-3xl bg-white/80 border-white/90 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Medios de Pago Populares
            </h3>
            <p className="text-xs text-slate-500 mb-4">Participación por tipo de transacción</p>

            <div className="h-56 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentBreakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {paymentBreakdownData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val: any) => `${val}%`}
                    contentStyle={{
                      backgroundColor: '#0F172A',
                      borderColor: '#1E293B',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Custom Legend */}
          <div className="space-y-1.5 pt-2 border-t border-slate-200/60 text-xs font-medium text-slate-700">
            {paymentBreakdownData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[idx] }} />
                  {item.name}
                </span>
                <span className="font-bold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Chart 3: Top Products Rotación & Ganancia Unitaria (Bar Chart) */}
      <div className="glass-panel p-6 rounded-3xl bg-white/80 border-white/90">
        <h3 className="text-lg font-bold text-slate-900 mb-1">
          Rentabilidad & Ganancia Unitaria por Producto
        </h3>
        <p className="text-xs text-slate-500 mb-6">Ganancia neta neta por unidad vs Precio de venta público</p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topProductsData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
              <YAxis stroke="#64748B" fontSize={12} tickFormatter={(val) => `$${val / 1000}k`} />
              <Tooltip
                formatter={(val: any) => formatCurrency(Number(val))}
                contentStyle={{
                  backgroundColor: '#0F172A',
                  borderColor: '#1E293B',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <Legend />
              <Bar dataKey="precio" name="Precio Venta ($)" fill="#0052FF" radius={[6, 6, 0, 0]} />
              <Bar dataKey="gananciaUnitaria" name="Ganancia Neta ($)" fill="#10B981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
