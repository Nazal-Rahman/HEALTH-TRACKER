import React, { useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Footprints, Utensils, Plus } from "lucide-react";

interface QuickActionsProps {
  onAddWater: (ml: number) => void;
  onAddSteps: (steps: number) => void;
  onAddCalories: (cal: number) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onAddWater, onAddSteps, onAddCalories }) => {
  const [customWater, setCustomWater] = useState("");
  const [customSteps, setCustomSteps] = useState("");
  const [customCalories, setCustomCalories] = useState("");
  const [showCustom, setShowCustom] = useState<string | null>(null);

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  const handleCustomSubmit = (type: string) => {
    if (type === "water") {
      const val = parseFloat(customWater);
      if (!isNaN(val) && val > 0) {
        onAddWater(Math.round(val));
        setCustomWater("");
        setShowCustom(null);
      }
    } else if (type === "steps") {
      const val = parseFloat(customSteps);
      if (!isNaN(val) && val > 0) {
        onAddSteps(Math.round(val));
        setCustomSteps("");
        setShowCustom(null);
      }
    } else if (type === "calories") {
      const val = parseFloat(customCalories);
      if (!isNaN(val) && val > 0) {
        onAddCalories(Math.round(val));
        setCustomCalories("");
        setShowCustom(null);
      }
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Water */}
      <div className="glass-card-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-info/20">
            <Droplets className="w-5 h-5 text-info" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Water</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => onAddWater(250)}
            className="px-4 py-2 rounded-2xl bg-info/20 text-info text-sm font-medium hover:bg-info/30 transition-colors"
          >
            +250ml 🥛
          </motion.button>
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => onAddWater(500)}
            className="px-4 py-2 rounded-2xl bg-info/20 text-info text-sm font-medium hover:bg-info/30 transition-colors"
          >
            +500ml 🍶
          </motion.button>
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => setShowCustom(showCustom === "water" ? null : "water")}
            className="px-4 py-2 rounded-2xl bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
        {showCustom === "water" && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-3 flex gap-2">
            <input
              type="number"
              placeholder="Enter ml"
              autoFocus
              value={customWater}
              onChange={(e) => setCustomWater(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCustomSubmit("water")}
              className="flex-1 px-3 py-2 rounded-xl bg-muted text-foreground text-sm border border-border focus:outline-none focus:ring-1 focus:ring-info"
            />
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => handleCustomSubmit("water")} className="px-4 py-2 rounded-xl gradient-blue-red text-primary-foreground text-sm font-medium">
              Add
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Steps */}
      <div className="glass-card-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-success/20">
            <Footprints className="w-5 h-5 text-success" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Walking</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <motion.button variants={buttonVariants} whileHover="hover" whileTap="tap" onClick={() => onAddSteps(1000)}
            className="px-4 py-2 rounded-2xl bg-success/20 text-success text-sm font-medium hover:bg-success/30 transition-colors">
            +1,000 🚶
          </motion.button>
          <motion.button variants={buttonVariants} whileHover="hover" whileTap="tap" onClick={() => onAddSteps(5000)}
            className="px-4 py-2 rounded-2xl bg-success/20 text-success text-sm font-medium hover:bg-success/30 transition-colors">
            +5,000 🏃
          </motion.button>
          <motion.button variants={buttonVariants} whileHover="hover" whileTap="tap" onClick={() => setShowCustom(showCustom === "steps" ? null : "steps")}
            className="px-4 py-2 rounded-2xl bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
        {showCustom === "steps" && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-3 flex gap-2">
            <input type="number" placeholder="Enter steps" autoFocus value={customSteps} onChange={(e) => setCustomSteps(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCustomSubmit("steps")}
              className="flex-1 px-3 py-2 rounded-xl bg-muted text-foreground text-sm border border-border focus:outline-none focus:ring-1 focus:ring-success" />
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => handleCustomSubmit("steps")} className="px-4 py-2 rounded-xl gradient-blue-red text-primary-foreground text-sm font-medium">
              Add
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Calories */}
      <div className="glass-card-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-xl bg-warning/20">
            <Utensils className="w-5 h-5 text-warning" />
          </div>
          <h3 className="font-display font-semibold text-foreground">Food</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          <motion.button variants={buttonVariants} whileHover="hover" whileTap="tap" onClick={() => onAddCalories(200)}
            className="px-4 py-2 rounded-2xl bg-warning/20 text-warning text-sm font-medium hover:bg-warning/30 transition-colors">
            +200 cal 🍎
          </motion.button>
          <motion.button variants={buttonVariants} whileHover="hover" whileTap="tap" onClick={() => onAddCalories(500)}
            className="px-4 py-2 rounded-2xl bg-warning/20 text-warning text-sm font-medium hover:bg-warning/30 transition-colors">
            +500 cal 🍽️
          </motion.button>
          <motion.button variants={buttonVariants} whileHover="hover" whileTap="tap" onClick={() => setShowCustom(showCustom === "calories" ? null : "calories")}
            className="px-4 py-2 rounded-2xl bg-muted text-muted-foreground text-sm font-medium hover:bg-muted/80 transition-colors">
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
        {showCustom === "calories" && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="mt-3 flex gap-2">
            <input type="number" placeholder="Enter calories" autoFocus value={customCalories} onChange={(e) => setCustomCalories(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCustomSubmit("calories")}
              className="flex-1 px-3 py-2 rounded-xl bg-muted text-foreground text-sm border border-border focus:outline-none focus:ring-1 focus:ring-warning" />
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => handleCustomSubmit("calories")} className="px-4 py-2 rounded-xl gradient-blue-red text-primary-foreground text-sm font-medium">
              Add
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default QuickActions;
