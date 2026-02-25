import React, { useState } from "react";
import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";
import { getProfile, getLogsForRange } from "@/lib/habitStore";
import { format } from "date-fns";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  LineChart, Line, Area, AreaChart,
  RadialBarChart, RadialBar, Legend,
} from "recharts";

const tabs = [
  { label: "Monthly", days: 30 },
  { label: "6 Months", days: 180 },
  { label: "Yearly", days: 365 },
];

const Analytics: React.FC = () => {
  const profile = getProfile();
  const [activeTab, setActiveTab] = useState(0);
  const range = tabs[activeTab].days;
  const logs = getLogsForRange(range);

  // Aggregate by week for longer ranges
  const chartData = range <= 30
    ? logs.map((l) => ({
        label: format(new Date(l.date), "MMM d"),
        water: l.water,
        steps: l.steps,
        calories: l.calories,
        score: l.healthScore,
      }))
    : (() => {
        const weeks: { label: string; water: number; steps: number; calories: number; score: number; count: number }[] = [];
        logs.forEach((l, i) => {
          const wi = Math.floor(i / 7);
          if (!weeks[wi]) weeks[wi] = { label: format(new Date(l.date), "MMM d"), water: 0, steps: 0, calories: 0, score: 0, count: 0 };
          weeks[wi].water += l.water;
          weeks[wi].steps += l.steps;
          weeks[wi].calories += l.calories;
          weeks[wi].score += l.healthScore;
          weeks[wi].count++;
        });
        return weeks.map((w) => ({
          label: w.label,
          water: Math.round(w.water / w.count),
          steps: Math.round(w.steps / w.count),
          calories: Math.round(w.calories / w.count),
          score: Math.round(w.score / w.count),
        }));
      })();

  // Radial data for goal completion
  const totalLogs = logs.filter((l) => l.water > 0 || l.steps > 0 || l.calories > 0);
  const avgCompletion = totalLogs.length
    ? Math.round(totalLogs.reduce((s, l) => s + l.healthScore, 0) / totalLogs.length)
    : 0;

  const radialData = [
    { name: "Water", value: totalLogs.length ? Math.round(totalLogs.reduce((s, l) => s + Math.min(l.water / profile.waterGoal, 1) * 100, 0) / totalLogs.length) : 0, fill: "hsl(200, 80%, 50%)" },
    { name: "Steps", value: totalLogs.length ? Math.round(totalLogs.reduce((s, l) => s + Math.min(l.steps / profile.stepsGoal, 1) * 100, 0) / totalLogs.length) : 0, fill: "hsl(150, 60%, 45%)" },
    { name: "Food", value: totalLogs.length ? Math.round(totalLogs.reduce((s, l) => s + (l.calories > 0 ? Math.max(0, 1 - Math.abs(l.calories - profile.caloriesGoal) / profile.caloriesGoal) * 100 : 0), 0) / totalLogs.length) : 0, fill: "hsl(40, 90%, 50%)" },
  ];

  const tooltipStyle = {
    background: "hsl(230, 20%, 14%)",
    border: "1px solid hsl(230, 15%, 22%)",
    borderRadius: 16,
    color: "hsl(210, 40%, 96%)",
  };

  return (
    <div>
      <AppHeader title="Analytics" userName={profile.name} />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto">
        {/* Tabs */}
        <div className="flex gap-2">
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-2 rounded-2xl text-sm font-medium transition-all ${
                i === activeTab
                  ? "gradient-blue-red text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Trend Line */}
        <div className="glass-card-lg p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">Health Score Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(220, 80%, 55%)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="hsl(350, 72%, 55%)" stopOpacity={0.05} />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="hsl(220, 80%, 55%)" />
                  <stop offset="100%" stopColor="hsl(350, 72%, 55%)" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 15%, 20%)" />
              <XAxis dataKey="label" tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
              <YAxis domain={[0, 100]} tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="score" stroke="url(#lineGrad)" fill="url(#areaGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Bar Chart */}
          <div className="glass-card-lg p-6">
            <h3 className="font-display font-semibold text-foreground mb-4">Water Intake</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 15%, 20%)" />
                <XAxis dataKey="label" tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="water" fill="hsl(200, 80%, 50%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radial Chart */}
          <div className="glass-card-lg p-6">
            <h3 className="font-display font-semibold text-foreground mb-4">Goal Completion</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="30%" outerRadius="90%" data={radialData} startAngle={90} endAngle={-270}>
                <RadialBar background={{ fill: "hsl(230, 15%, 18%)" }} dataKey="value" cornerRadius={10} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: 12, color: "hsl(220, 10%, 55%)" }} />
                <Tooltip contentStyle={tooltipStyle} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Steps Chart */}
        <div className="glass-card-lg p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">Steps Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 15%, 20%)" />
              <XAxis dataKey="label" tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
              <YAxis tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="steps" stroke="hsl(150, 60%, 45%)" strokeWidth={2} dot={{ fill: "hsl(150, 60%, 45%)", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  );
};

export default Analytics;
