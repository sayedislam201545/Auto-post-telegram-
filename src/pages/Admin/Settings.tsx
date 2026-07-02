import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { dataService } from '../../services/dataService';
import { SystemSettings } from '../../types';
import { Save, ShieldAlert, Bot } from 'lucide-react';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../contexts/ToastContext';
import { Skeleton } from '../../components/ui/Loader';

export const AdminSettings: React.FC = () => {
  const { success, error } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<SystemSettings>({
    botUsername: '',
    botToken: '',
    webhookUrl: '',
    miniAppUrl: '',
    maintenanceMode: false,
    appVersion: '1.0.0',
    forceUpdate: false,
    supportLink: '',
    privacyPolicy: '',
    terms: ''
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const data = await dataService.getSystemSettings();
        if (data) setSettings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await dataService.updateSystemSettings(settings);
      success('Settings saved securely');
    } catch (err: any) {
      error(err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 space-y-6 max-w-3xl mx-auto">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full rounded-[24px]" />
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 md:p-6 lg:p-8 max-w-4xl mx-auto h-full overflow-y-auto custom-scrollbar"
    >
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-100">System Settings</h1>
          <p className="text-slate-400 mt-1">Configure the core platform and Telegram Bot details.</p>
        </div>
        <Button 
          onClick={handleSave} 
          isLoading={saving}
          leftIcon={<Save size={18} />}
        >
          Save Changes
        </Button>
      </header>

      <div className="space-y-6">
        <section className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
          <div className="flex items-center gap-2 mb-6">
            <Bot className="text-tg-blue" size={24} />
            <h2 className="text-xl font-bold text-slate-100">Telegram Bot Configuration</h2>
          </div>
          
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-6 flex gap-3 text-amber-500">
            <ShieldAlert size={20} className="shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-bold mb-1">Security Warning</p>
              <p className="opacity-90 leading-relaxed">The Bot Token is a highly sensitive credential. It will only be readable by Firebase Admin/Cloud Functions. Never expose this token in client-facing API responses.</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Input 
              label="Bot Username" 
              placeholder="@your_platform_bot"
              value={settings.botUsername}
              onChange={(e) => setSettings({ ...settings, botUsername: e.target.value })}
            />
            <Input 
              label="Bot Token" 
              type="password"
              placeholder="1234567890:ABCDEFGHIJKLMNOPQRSTUVWXYZ"
              value={settings.botToken}
              onChange={(e) => setSettings({ ...settings, botToken: e.target.value })}
            />
          </div>
        </section>

        <section className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
          <h2 className="text-xl font-bold text-slate-100 mb-6">Application URLs</h2>
          
          <div className="space-y-6">
            <Input 
              label="Webhook URL (For Bot API)" 
              placeholder="https://your-backend.com/webhook"
              value={settings.webhookUrl}
              onChange={(e) => setSettings({ ...settings, webhookUrl: e.target.value })}
            />
            <Input 
              label="Mini App URL" 
              placeholder="https://t.me/your_bot/app"
              value={settings.miniAppUrl}
              onChange={(e) => setSettings({ ...settings, miniAppUrl: e.target.value })}
            />
          </div>
        </section>
        
        <section className="bg-white/5 border border-white/5 rounded-[24px] p-6 backdrop-blur-md">
           <h2 className="text-xl font-bold text-slate-100 mb-6">General Information</h2>
           <div className="grid md:grid-cols-2 gap-6">
            <Input 
              label="Support Link" 
              placeholder="https://t.me/support_channel"
              value={settings.supportLink}
              onChange={(e) => setSettings({ ...settings, supportLink: e.target.value })}
            />
            <Input 
              label="App Version" 
              placeholder="1.0.0"
              value={settings.appVersion}
              onChange={(e) => setSettings({ ...settings, appVersion: e.target.value })}
            />
          </div>
        </section>
      </div>
    </motion.div>
  );
};
