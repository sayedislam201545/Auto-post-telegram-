import React, { useState } from 'react';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { dataService } from '../../services/dataService';
import { Save, Hash, Type, AlignLeft } from 'lucide-react';

export const AddChannelTab: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    chatId: '',
    description: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Channel Name is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (!formData.username.startsWith('@')) newErrors.username = 'Username must start with @';
    
    if (!formData.chatId.trim()) newErrors.chatId = 'Chat ID is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || !user) return;
    
    setIsSubmitting(true);
    try {
      await dataService.createChannel(user.telegramId, formData);
      success('Channel added successfully!');
      setFormData({ name: '', username: '', chatId: '', description: '' });
      onNavigate('channels');
    } catch (err: any) {
      error(err.message || 'Failed to add channel');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white/5 border border-white/10 p-5 rounded-[24px] backdrop-blur-md space-y-4">
        <div className="mb-2">
          <h2 className="text-lg font-bold text-slate-100">Connect Channel</h2>
          <p className="text-xs text-slate-400 mt-1">Make sure to add the platform bot as an administrator to your channel first.</p>
        </div>
        
        <Input 
          label="Channel Name *" 
          leftIcon={<Type size={18} />}
          placeholder="e.g. My Awesome Channel" 
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          error={errors.name}
        />

        <Input 
          label="Channel Username *" 
          leftIcon={<span className="font-bold text-slate-400">@</span>}
          placeholder="@channel_username" 
          value={formData.username}
          onChange={(e) => {
            let val = e.target.value;
            if (val && !val.startsWith('@')) val = '@' + val;
            setFormData({ ...formData, username: val });
          }}
          error={errors.username}
        />
        
        <Input 
          label="Chat ID *" 
          leftIcon={<Hash size={18} />}
          placeholder="e.g. -100123456789" 
          value={formData.chatId}
          onChange={(e) => setFormData({ ...formData, chatId: e.target.value })}
          error={errors.chatId}
        />
        
        <Textarea 
          label="Description (Optional)" 
          placeholder="Internal notes about this channel..." 
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
        />
      </div>

      <Button 
        className="w-full" 
        size="lg" 
        leftIcon={<Save size={20} />}
        isLoading={isSubmitting}
        onClick={handleSubmit}
      >
        Save Channel
      </Button>
    </div>
  );
};
