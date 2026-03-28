import React from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from "recharts";
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ClipboardCheck, 
  FileOutput,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

function KPICard({ title, value, icon, trend, subtitle }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-slate-50 text-slate-700 rounded-lg border border-slate-100">
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            trend.isUp ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
          }`}>
            {trend.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {trend.value}
          </div>
        )}
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-medium text-slate-500">{title}</h3>
        <p className="text-2xl font-bold text-slate-900">{value}</p>
        {subtitle && <p className="text-xs text-slate-400 mt-2">{subtitle}</p>}
      </div>
    </div>
  );
}

const processingTrendData = [
  { name: "Mon", value: 12400 },
  { name: "Tue", value: 13200 },
  { name: "Wed", value: 14500 },
  { name: "Thu", value: 12800 },
  { name: "Fri", value: 15600 },
  { name: "Sat", value: 8400 },
  { name: "Sun", value: 7200 },
];

const statusDistributionData = [
  { name: "Verified", value: 85, color: "#22c55e" },
  { name: "Flagged", value: 10, color: "#f59e0b" },
  { name: "Missing", value: 3, color: "#ef4444" },
  { name: "Low Confidence", value: 2, color: "#a855f7" },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">
          Ops Console
        </h1>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
          Civil Record Digitization Intelligence — Global Overview
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        <KPICard
          title="Records Processed"
          value="1,245,802"
          icon={<FileText size={20} />}
          trend={{ value: "+12.5%", isUp: true }}
        />
        <KPICard
          title="In Queue"
          value="12,842"
          icon={<Clock size={20} />}
          subtitle="Estimated: 45 min"
        />
        <KPICard
          title="Verified Rate"
          value="94.2%"
          icon={<CheckCircle2 size={20} />}
          trend={{ value: "+0.8%", isUp: true }}
        />
        <KPICard
          title="Flagged Rate"
          value="4.8%"
          icon={<AlertTriangle size={20} />}
          trend={{ value: "-0.2%", isUp: false }}
        />
        <KPICard
          title="Manual Review"
          value="1,156"
          icon={<ClipboardCheck size={20} />}
          subtitle="42 critical items"
        />
        <KPICard
          title="Exported Artifacts"
          value="1.2M"
          icon={<FileOutput size={20} />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* BAR CHART */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Processing Trend
              </h3>
              <p className="text-xs text-slate-500">
                Document volume over the last 7 days
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-blue-500 rounded-full"></div>
              <span className="text-xs text-slate-600 font-medium">
                Daily Volume
              </span>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={processingTrendData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#f1f5f9"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#64748b" }}
                />
                <Tooltip
                  cursor={{ fill: "#f8fafc" }}
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #e2e8f0",
                    boxShadow:
                      "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Bar
                  dataKey="value"
                  fill="#3b82f6"
                  radius={[4, 4, 0, 0]}
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-slate-900 mb-1">
            Status Distribution
          </h3>
          <p className="text-xs text-slate-500 mb-8">
            Overall data quality metrics
          </p>

          <div className="h-[240px] w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-slate-900">94%</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Quality
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {statusDistributionData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="text-xs text-slate-600 font-medium">
                    {item.name}
                  </span>
                </div>
                <span className="text-xs font-bold text-slate-900">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}