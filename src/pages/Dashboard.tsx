import React, { useState, useCallback } from "react";
import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";
import ProgressRing from "@/components/ProgressRing";
import QuickActions from "@/components/QuickActions";
import {
  getDailyLog,
  getProfile,
  addWater,
  addSteps,
  addCalories,
  getWeeklyAverage,
  getLogsForRange,
  DailyLog,
} from "@/lib/habitStore";
import { format } from "date-fns";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { Droplets, Footprints, Flame, TrendingUp } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const Dashboard: React.FC = () => {
  const profile = getProfile();
  const [log, setLog] = useState<DailyLog>(getDailyLog());
  const weekly = getWeeklyAverage();
  const weekData = getLogsForRange(7).map((l) => ({
    day: format(new Date(l.date), "EEE"),
    water: l.water,
    steps: l.steps,
    calories: l.calories,
    score: l.healthScore,
  }));

  const refresh = useCallback(() => setLog(getDailyLog()), []);

  const handleAddWater = (ml: number) => { addWater(ml); refresh(); };
  const handleAddSteps = (s: number) => { addSteps(s); refresh(); };
  const handleAddCalories = (c: number) => { addCalories(c); refresh(); };

  return (
    <div>
      <AppHeader title="Dashboard" userName={profile.name} />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="p-4 md:p-6 space-y-6 max-w-6xl mx-auto"
      >
        {/* Health Score */}
        <motion.div variants={item} className="glass-card-lg p-6 text-center gradient-border">
          <p className="text-sm text-muted-foreground mb-2">Today's Health Score</p>
          <div className="flex items-center justify-center">
            <ProgressRing
              value={log.healthScore}
              max={100}
              size={160}
              strokeWidth={12}
              label="Health Score"
              unit="pts"
              gradientId="healthGrad"
              colorFrom="hsl(220, 80%, 55%)"
              colorTo="hsl(350, 72%, 55%)"
            />
          </div>
        </motion.div>

        {/* Progress Rings */}
        <motion.div variants={item} className="grid grid-cols-3 gap-4">
          <div className="glass-card-lg p-5 flex justify-center">
            <ProgressRing
              value={log.water}
              max={profile.waterGoal}
              size={120}
              strokeWidth={8}
              label="Water"
              unit="ml"
              gradientId="waterG"
              colorFrom="hsl(200, 80%, 50%)"
              colorTo="hsl(220, 90%, 60%)"
            />
          </div>
          <div className="glass-card-lg p-5 flex justify-center">
            <ProgressRing
              value={log.steps}
              max={profile.stepsGoal}
              size={120}
              strokeWidth={8}
              label="Steps"
              unit="steps"
              gradientId="stepsG"
              colorFrom="hsl(150, 60%, 45%)"
              colorTo="hsl(120, 70%, 50%)"
            />
          </div>
          <div className="glass-card-lg p-5 flex justify-center">
            <ProgressRing
              value={log.calories}
              max={profile.caloriesGoal}
              size={120}
              strokeWidth={8}
              label="Calories"
              unit="kcal"
              gradientId="calG"
              colorFrom="hsl(40, 90%, 50%)"
              colorTo="hsl(20, 90%, 55%)"
            />
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={item}>
          <h3 className="font-display font-semibold text-foreground mb-3">Quick Log</h3>
          <QuickActions
            onAddWater={handleAddWater}
            onAddSteps={handleAddSteps}
            onAddCalories={handleAddCalories}
          />
        </motion.div>

        {/* Weekly Summary */}
        <motion.div variants={item} className="glass-card-lg p-6">
          <h3 className="font-display font-semibold text-foreground mb-1">Weekly Summary</h3>
          <p className="text-xs text-muted-foreground mb-4">Average over the past 7 days</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: Droplets, label: "Water", value: `${weekly.water}ml`, color: "text-info" },
              { icon: Footprints, label: "Steps", value: weekly.steps.toLocaleString(), color: "text-success" },
              { icon: Flame, label: "Calories", value: `${weekly.calories}`, color: "text-warning" },
              { icon: TrendingUp, label: "Score", value: `${weekly.score}/100`, color: "text-primary" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center gap-3 p-3 rounded-2xl bg-muted/30">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-sm font-semibold text-foreground">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weekly Chart */}
        <motion.div variants={item} className="glass-card-lg p-6">
          <h3 className="font-display font-semibold text-foreground mb-4">Weekly Health Score</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 15%, 20%)" />
              <XAxis dataKey="day" tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: "hsl(220, 10%, 55%)", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(230, 20%, 14%)",
                  border: "1px solid hsl(230, 15%, 22%)",
                  borderRadius: 16,
                  color: "hsl(210, 40%, 96%)",
                }}
              />
              <Bar dataKey="score" fill="url(#barGrad)" radius={[8, 8, 0, 0]} />
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(220, 80%, 55%)" />
                  <stop offset="100%" stopColor="hsl(350, 72%, 55%)" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
