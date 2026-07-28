import React, { useState } from 'react';
import { Download, Search, MessageCircle, Eye, CheckCircle2, Clock, Truck, XCircle } from 'lucide-react';
import { useProductContext } from '../../context/ProductContext';
import type { Order, OrderStatus } from '../../types';
import { formatCurrency } from '../../utils/formatters';

export const OrderManagement: React.FC = () => {
  const { orders, updateOrderStatus } = useProductContext();
  const [search, setSearch] = useState('');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<string>('Todos');
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.customerPhone.includes(search);
    const matchesStatus = selectedStatusFilter === 'Todos' || o.status === selectedStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const exportToCSV = () => {
    const headers = [
      'ID Orden',
      'Fecha',
      'Cliente',
      'Telefono',
      'Direccion',
      'Productos',
      'Medio de Pago',
      'Metodo Envio',
      'Subtotal',
      'Ajuste Pago',
      'Envio',
      'Total Final',
      'Estado'
    ];

    const rows = orders.map((o) => [
      o.id,
      `"${o.date}"`,
      `"${o.customerName}"`,
      `"${o.customerPhone}"`,
      `"${o.customerAddress}"`,
      `"${o.items.map((i) => `${i.quantity}x ${i.name}`).join(' | ')}"`,
      `"${o.paymentMethod}"`,
      `"${o.shippingMethod}"`,
      o.subtotal,
      o.paymentAdjustment,
      o.shippingCost,
      o.total,
      o.status
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `reporte_ventas_agtech_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Pagado':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Enviado':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Entregado':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Pendiente':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'Cancelado':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900">
            Gestor de Pedidos y Registro de Ventas
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Seguimiento de órdenes de compra, cambio de estados y descarga de reportes CSV.
          </p>
        </div>

        <button
          onClick={exportToCSV}
          className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-lg flex items-center gap-2 self-start sm:self-auto"
        >
          <Download className="w-4 h-4 text-[#00D2FF]" /> Exportar Reporte CSV / Excel
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="glass-panel p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/80 border-white/90">
        <div className="flex items-center gap-3 flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por ID (#AG-...), cliente o teléfono..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-500 shrink-0">Filtrar Estado:</span>
          <select
            value={selectedStatusFilter}
            onChange={(e) => setSelectedStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl glass-input text-xs font-bold text-slate-800 bg-white"
          >
            <option value="Todos">Todos los Estados</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Pagado">Pagado</option>
            <option value="Enviado">Enviado</option>
            <option value="Entregado">Entregado</option>
            <option value="Cancelado">Cancelado</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="glass-panel rounded-3xl overflow-hidden bg-white/80 border-white/90 shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/80 text-slate-600 font-extrabold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="p-4">Orden / Fecha</th>
                <th className="p-4">Cliente</th>
                <th className="p-4">Medio de Pago</th>
                <th className="p-4">Total</th>
                <th className="p-4 text-center">Estado</th>
                <th className="p-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/80 font-medium text-slate-800">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 font-mono">
                    <div className="font-extrabold text-[#0052FF]">{order.id}</div>
                    <div className="text-[10px] text-slate-400">{order.date}</div>
                  </td>

                  <td className="p-4">
                    <div className="font-bold text-slate-900">{order.customerName}</div>
                    <div className="text-[10px] text-slate-500">{order.customerPhone}</div>
                  </td>

                  <td className="p-4">
                    <div className="font-semibold text-slate-700">{order.paymentMethod}</div>
                    <div className="text-[10px] text-slate-400">{order.shippingMethod}</div>
                  </td>

                  <td className="p-4 font-extrabold text-slate-900 font-mono">
                    {formatCurrency(order.total)}
                  </td>

                  {/* Status Toggle Cell */}
                  <td className="p-4 text-center">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      className={`px-3 py-1.5 rounded-full font-bold text-[11px] border cursor-pointer ${getStatusBadge(
                        order.status
                      )}`}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="Pagado">Pagado</option>
                      <option value="Enviado">Enviado</option>
                      <option value="Entregado">Entregado</option>
                      <option value="Cancelado">Cancelado</option>
                    </select>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() =>
                          window.open(
                            `https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}`,
                            '_blank'
                          )
                        }
                        title="Contactar Cliente WhatsApp"
                        className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setViewingOrder(order)}
                        title="Ver Detalle de Pedido"
                        className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Viewing Order Details Modal */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setViewingOrder(null)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-lg glass-panel rounded-3xl p-6 bg-white shadow-2xl z-10 text-left space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-extrabold text-lg text-slate-900">
                Detalle de Orden {viewingOrder.id}
              </h3>
              <button
                onClick={() => setViewingOrder(null)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <p><strong>Cliente:</strong> {viewingOrder.customerName}</p>
              <p><strong>WhatsApp:</strong> {viewingOrder.customerPhone}</p>
              <p><strong>Dirección:</strong> {viewingOrder.customerAddress}</p>
              <p><strong>Medio de Pago:</strong> {viewingOrder.paymentMethod}</p>
              <p><strong>Método de Envío:</strong> {viewingOrder.shippingMethod}</p>

              <div className="pt-2 border-t font-bold text-slate-900">Items Comprados:</div>
              <div className="space-y-1">
                {viewingOrder.items.map((i, idx) => (
                  <div key={idx} className="flex justify-between p-2 rounded-lg bg-slate-50">
                    <span>{i.quantity}x {i.name}</span>
                    <span>{formatCurrency(i.unitPrice * i.quantity)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t font-extrabold text-sm flex justify-between text-[#0052FF]">
                <span>Total Pedido:</span>
                <span>{formatCurrency(viewingOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
