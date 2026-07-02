import React, { useState } from 'react';
import { Input } from '../../components/ui/Input';
import { Textarea } from '../../components/ui/Textarea';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { dataService } from '../../services/dataService';
import { Send, Image as ImageIcon, Link as LinkIcon, Video } from 'lucide-react';

export const CreateTab: React.FC<{ onNavigate: (tab: string) => void }> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { success, error } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    imageUrl: '',
    videoUrl: '',
    buttonText: '',
    buttonUrl: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    if (formData.imageUrl && !isValidUrl(formData.imageUrl)) {
      newErrors.imageUrl = 'Invalid URL';
    }
    
    if (formData.videoUrl && !isValidUrl(formData.videoUrl)) {
      newErrors.videoUrl = 'Invalid URL';
    }
    
    if (formData.buttonText && !formData.buttonUrl) {
      newErrors.buttonUrl = 'Button URL is required if text is provided';
    }
    
    if (formData.buttonUrl && !isValidUrl(formData.buttonUrl)) {
      newErrors.buttonUrl = 'Invalid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValidUrl = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = async () => {
    if (!validate() || !user) return;
    
    setIsSubmitting(true);
    try {
      await dataService.createPost(user.telegramId, formData);
      success('Post created successfully!');
      setFormData({ title: '', message: '', imageUrl: '', videoUrl: '', buttonText: '', buttonUrl: '' });
      onNavigate('posts');
    } catch (err: any) {
      error(err.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white/5 border border-white/10 p-5 rounded-[24px] backdrop-blur-md space-y-4">
        <h2 className="text-lg font-bold text-slate-100">Compose Message</h2>
        
        <Input 
          label="Post Title (Internal)" 
          placeholder="e.g. Weekly Update" 
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        
        <Textarea 
          label="Message *" 
          placeholder="Type your message here..." 
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          error={errors.message}
          rows={5}
        />
        
        <div className="pt-2 border-t border-white/5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-400">Media (Optional)</h3>
          
          <Input 
            leftIcon={<ImageIcon size={18} />}
            placeholder="Image URL (https://...)" 
            value={formData.imageUrl}
            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
            error={errors.imageUrl}
          />
          
          <Input 
            leftIcon={<Video size={18} />}
            placeholder="Video URL (https://...)" 
            value={formData.videoUrl}
            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
            error={errors.videoUrl}
          />
        </div>

        <div className="pt-2 border-t border-white/5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-400">Inline Button (Optional)</h3>
          <div className="grid grid-cols-2 gap-3">
            <Input 
              placeholder="Button Text" 
              value={formData.buttonText}
              onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
            />
            <Input 
              leftIcon={<LinkIcon size={18} />}
              placeholder="URL" 
              value={formData.buttonUrl}
              onChange={(e) => setFormData({ ...formData, buttonUrl: e.target.value })}
              error={errors.buttonUrl}
            />
          </div>
        </div>
      </div>

      <Button 
        className="w-full" 
        size="lg" 
        rightIcon={<Send size={20} />}
        isLoading={isSubmitting}
        onClick={handleSubmit}
      >
        Save & Publish Later
      </Button>
    </div>
  );
};
