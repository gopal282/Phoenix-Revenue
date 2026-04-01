import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  ComposedChart,
  Line,
  LabelList,
} from 'recharts';
import {
  TrendingUp,
  Users,
  DollarSign,
  PieChart as PieChartIcon,
  BarChart3,
  Table as TableIcon,
} from 'lucide-react';
import {
  employees,
  others,
  monthlyData,
  monthlyPercentageData,
  totalRevenue,
  formatCurrency,
  months,
} from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'overview' | 'detailed'>('overview');

  const formatCurrencyShort = (value: number) => {
    if (!value) return '';
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
    return `₹${value}`;
  };

  const pieData = [
    ...employees.map((e) => ({ name: e.name, value: e.total, color: e.color })),
    ...others.map((o) => ({ name: o.name, value: o.total, color: o.color })),
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const totalRev = payload[0].payload.total;
      const totalClosures = payload[0].payload.totalClosures;
      return (
        <div className="bg-white p-4 border border-gray-200 shadow-lg rounded-lg min-w-[250px]">
          <p className="font-bold text-gray-800 mb-1">{label}</p>
          <p className="text-xs text-gray-500 mb-3 border-b pb-2">
            Total Revenue: <span className="font-bold text-gray-900">{formatCurrency(totalRev)}</span><br/>
            Total Closures: <span className="font-bold text-gray-900">{totalClosures}</span>
          </p>
          {payload.filter((p: any) => p.dataKey !== 'totalClosures').map((entry: any, index: number) => {
            const closures = entry.payload[`${entry.name}_closures`];
            if (entry.value === 0) return null;
            return (
              <div key={index} className="flex justify-between items-center gap-4 text-sm mb-1">
                <span style={{ color: entry.color }} className="font-medium">
                  {entry.name}:
                </span>
                <div className="text-right">
                  <span className="font-semibold block">{formatCurrency(entry.value)}</span>
                  <span className="text-xs text-gray-500">{closures} closure{closures !== 1 ? 's' : ''}</span>
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  const CustomPercentTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload[0].payload.total;
      const totalClosures = payload[0].payload.totalClosures;
      return (
        <div className="bg-white p-4 border border-gray-200 shadow-lg rounded-lg">
          <p className="font-bold text-gray-800 mb-2">{label} (Percentage)</p>
          <p className="text-xs text-gray-500 mb-2 border-b pb-2">
            Total Revenue: <span className="font-bold text-gray-900">{formatCurrency(total)}</span><br/>
            Total Closures: <span className="font-bold text-gray-900">{totalClosures}</span>
          </p>
          {payload.map((entry: any, index: number) => {
            const percent = total > 0 ? ((entry.value / total) * 100).toFixed(1) : 0;
            const closures = entry.payload[`${entry.name}_closures`];
            if (entry.value === 0) return null;
            return (
              <div key={index} className="flex justify-between items-center gap-4 text-sm mb-1">
                <span style={{ color: entry.color }} className="font-medium">
                  {entry.name}:
                </span>
                <div className="text-right">
                  <span className="font-semibold">
                    {formatCurrency(entry.value)} <span className="text-gray-500 font-normal">({percent}%)</span>
                  </span>
                  <span className="block text-xs text-gray-500">{closures} closure{closures !== 1 ? 's' : ''}</span>
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Phoenix Business Advisory</h1>
            <p className="text-sm text-gray-500">Annual Sales Performance Report (Apr 2025 - Mar 2026)</p>
          </div>
          <div className="flex space-x-2 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'overview' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <BarChart3 className="inline-block w-4 h-4 mr-2" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('detailed')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'detailed' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <TableIcon className="inline-block w-4 h-4 mr-2" />
              Detailed Data
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <DollarSign className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg">
              <TrendingUp className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Top Performer</p>
              <p className="text-2xl font-bold text-gray-900">Vaidehi</p>
              <p className="text-xs text-gray-400">{formatCurrency(7009915)}</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Team Members</p>
              <p className="text-2xl font-bold text-gray-900">{employees.length + others.length}</p>
            </div>
          </div>
        </div>

        {activeTab === 'overview' && (
          <>
            {/* Overall Monthly Trend */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
                Monthly Revenue Contribution (Stacked)
              </h2>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={monthlyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis
                      yAxisId="left"
                      tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(value) => `${value} Cls`}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend iconType="circle" />
                    {employees.map((emp) => (
                      <Bar key={emp.name} yAxisId="left" dataKey={emp.name} stackId="a" fill={emp.color} radius={[0, 0, 0, 0]}>
                        <LabelList dataKey={emp.name} position="center" formatter={(val: number) => val > 0 ? formatCurrencyShort(val) : ''} style={{ fontSize: '10px', fill: '#fff', textShadow: '0px 0px 2px rgba(0,0,0,0.8)' }} />
                      </Bar>
                    ))}
                    <Line yAxisId="left" type="monotone" dataKey="total" stroke="transparent" dot={false} activeDot={false}>
                      <LabelList dataKey="total" position="top" formatter={formatCurrencyShort} style={{ fontSize: '11px', fontWeight: 'bold', fill: '#374151' }} />
                    </Line>
                    <Line yAxisId="right" type="monotone" dataKey="totalClosures" name="Total Closures" stroke="#475569" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }}>
                      <LabelList dataKey="totalClosures" position="bottom" formatter={(val: number) => val > 0 ? `${val} Cls` : ''} style={{ fontSize: '11px', fontWeight: 'bold', fill: '#0f172a' }} />
                    </Line>
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Percentage Contribution */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <PieChartIcon className="w-5 h-5 mr-2 text-emerald-500" />
                Monthly Percentage Contribution (100% Stacked)
              </h2>
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData} stackOffset="expand" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis tickFormatter={(value) => `${Math.round(value * 100)}%`} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomPercentTooltip />} />
                    <Legend iconType="circle" />
                    {employees.map((emp) => (
                      <Bar key={emp.name} dataKey={emp.name} stackId="a" fill={emp.color}>
                        <LabelList dataKey={emp.name} position="center" formatter={(val: number) => val > 0 ? formatCurrencyShort(val) : ''} style={{ fontSize: '10px', fill: '#fff', textShadow: '0px 0px 2px rgba(0,0,0,0.8)' }} />
                      </Bar>
                    ))}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Individual Employee Charts */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Individual Employee Performance</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {employees.map((emp) => {
                  const empData = months.map((m, i) => ({ month: m, value: emp.data[i], closures: emp.closures[i] }));
                  return (
                    <div key={emp.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-gray-800 flex items-center">
                          <span
                            className="w-3 h-3 rounded-full mr-2"
                            style={{ backgroundColor: emp.color }}
                          ></span>
                          {emp.name}
                        </h3>
                        <span className="text-sm font-semibold text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                          Total: {formatCurrency(emp.total)}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
                        <div className="bg-blue-50 p-2 rounded border border-blue-100">
                          <p className="text-blue-600 font-semibold">IAR L-1</p>
                          <p className="font-bold text-gray-900">{formatCurrency(emp.breakdown.IAR)}</p>
                        </div>
                        <div className="bg-emerald-50 p-2 rounded border border-emerald-100">
                          <p className="text-emerald-600 font-semibold">NIV Visa 858</p>
                          <p className="font-bold text-gray-900">{formatCurrency(emp.breakdown.NIV)}</p>
                        </div>
                        <div className="bg-purple-50 p-2 rounded border border-purple-100">
                          <p className="text-purple-600 font-semibold">Other</p>
                          <p className="font-bold text-gray-900">{formatCurrency(emp.breakdown.Other)}</p>
                        </div>
                      </div>
                      <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                          <ComposedChart data={empData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                            <YAxis
                              yAxisId="left"
                              tickFormatter={(value) => `₹${(value / 100000).toFixed(0)}L`}
                              axisLine={false}
                              tickLine={false}
                              tick={{ fontSize: 12 }}
                              width={60}
                            />
                            <YAxis
                              yAxisId="right"
                              orientation="right"
                              axisLine={false}
                              tickLine={false}
                              tick={{ fontSize: 12 }}
                              width={30}
                            />
                            <Tooltip
                              content={({ active, payload, label }) => {
                                if (active && payload && payload.length) {
                                  const rev = payload.find(p => p.dataKey === 'value')?.value || 0;
                                  const cls = payload.find(p => p.dataKey === 'closures')?.value || 0;
                                  return (
                                    <div className="bg-white p-3 border border-gray-200 shadow-lg rounded-lg">
                                      <p className="font-bold text-gray-800 mb-2">{label}</p>
                                      <p className="text-sm"><span className="font-medium" style={{color: emp.color}}>Revenue:</span> {formatCurrency(rev)}</p>
                                      <p className="text-sm"><span className="font-medium text-gray-600">Closures:</span> {cls}</p>
                                    </div>
                                  );
                                }
                                return null;
                              }}
                              cursor={{ fill: '#f9fafb' }}
                            />
                            <Bar yAxisId="left" dataKey="value" name="Revenue" fill={emp.color} radius={[4, 4, 0, 0]}>
                              <LabelList dataKey="value" position="top" formatter={formatCurrencyShort} style={{ fontSize: '11px', fill: '#4b5563' }} />
                            </Bar>
                            <Line yAxisId="right" type="monotone" dataKey="closures" name="Closures" stroke="#475569" strokeWidth={2} dot={{ r: 3 }}>
                              <LabelList dataKey="closures" position="bottom" formatter={(val: number) => val > 0 ? val : ''} style={{ fontSize: '12px', fontWeight: 'bold', fill: '#0f172a' }} />
                            </Line>
                          </ComposedChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Overall Pie Chart & Others */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-1">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Overall Revenue Share</h2>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => formatCurrency(value)} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 lg:col-span-2">
                <h2 className="text-lg font-bold text-gray-900 mb-6">Additional Contributions (Others)</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {others.map((oth) => (
                    <div key={oth.name} className="p-4 border border-gray-100 rounded-lg bg-gray-50">
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-gray-800">{oth.name}</h3>
                        <span className="font-semibold text-gray-900">{formatCurrency(oth.total)}</span>
                      </div>
                      <p className="text-sm text-gray-500">{oth.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'detailed' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Detailed Monthly Revenue Breakdown</h2>
              <p className="text-sm text-gray-500 mt-1">Comprehensive view of all monthly closures per BDM.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Employee</th>
                    {months.map((m) => (
                      <th key={m} className="px-4 py-4 font-semibold text-right">
                        {m}
                      </th>
                    ))}
                    <th className="px-6 py-4 font-bold text-right bg-gray-100">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((emp) => (
                    <tr key={emp.name} className="bg-white border-b border-gray-100 hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900 flex items-center whitespace-nowrap">
                        <span
                          className="w-2 h-2 rounded-full mr-2"
                          style={{ backgroundColor: emp.color }}
                        ></span>
                        {emp.name}
                      </td>
                      {emp.data.map((val, i) => (
                        <td key={i} className="px-4 py-4 text-right text-gray-600">
                          {val > 0 ? formatCurrency(val) : '-'}
                        </td>
                      ))}
                      <td className="px-6 py-4 text-right font-bold bg-gray-50 text-gray-900">
                        {formatCurrency(emp.total)}
                      </td>
                    </tr>
                  ))}
                  {/* Totals Row */}
                  <tr className="bg-gray-100 border-t-2 border-gray-200">
                    <td className="px-6 py-4 font-bold text-gray-900">Monthly Total</td>
                    {monthlyData.map((data: any, i) => (
                      <td key={i} className="px-4 py-4 text-right font-bold text-gray-900">
                        {data.total > 0 ? formatCurrency(data.total) : '-'}
                      </td>
                    ))}
                    <td className="px-6 py-4 text-right font-bold text-blue-600">
                      {formatCurrency(employees.reduce((acc, emp) => acc + emp.total, 0))}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
