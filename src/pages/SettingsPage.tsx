import React, { useState } from "react";
import { motion } from "framer-motion";
import AppHeader from "@/components/AppHeader";
import { getProfile, saveProfile, UserProfile } from "@/lib/habitStore";
import { Save } from "lucide-react";

const SettingsPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(getProfile());
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-2xl bg-muted text-foreground text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all";

  return (
    <div>
      <AppHeader title="Settings" userName={profile.name} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-4 md:p-6 max-w-2xl mx-auto space-y-6">
        <div className="glass-card-lg p-6 space-y-4">
          <h3 className="font-display font-semibold text-foreground">Profile</h3>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Name</label>
            <input className={inputClass} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Email</label>
            <input className={inputClass} value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          </div>
        </div>

        <div className="glass-card-lg p-6 space-y-4">
          <h3 className="font-display font-semibold text-foreground">Daily Goals</h3>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Water Goal (ml)</label>
            <input type="number" className={inputClass} value={profile.waterGoal} onChange={(e) => setProfile({ ...profile, waterGoal: parseInt(e.target.value) || 0 })} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Steps Goal</label>
            <input type="number" className={inputClass} value={profile.stepsGoal} onChange={(e) => setProfile({ ...profile, stepsGoal: parseInt(e.target.value) || 0 })} />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Calories Goal (kcal)</label>
            <input type="number" className={inputClass} value={profile.caloriesGoal} onChange={(e) => setProfile({ ...profile, caloriesGoal: parseInt(e.target.value) || 0 })} />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="w-full py-3 rounded-2xl gradient-blue-red text-primary-foreground font-semibold flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" />
          {saved ? "Saved!" : "Save Settings"}
        </motion.button>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
