import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Tabs } from '../../components/ui/Tabs';
import { PenSquare, List, History } from 'lucide-react';
import { CreateTab } from './CreateTab';
import { MyPostsTab } from './MyPostsTab';
import { HistoryTab } from './HistoryTab';

export const CreatePostPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('create');

  const tabs = [
    { id: 'create', label: 'Create', icon: <PenSquare size={16} /> },
    { id: 'posts', label: 'My Posts', icon: <List size={16} /> },
    { id: 'history', label: 'History', icon: <History size={16} /> },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-2 sticky top-0 bg-navy-800/80 backdrop-blur-xl z-20">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-20 pt-2 custom-scrollbar relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === 'create' && <CreateTab onNavigate={(tab) => setActiveTab(tab)} />}
            {activeTab === 'posts' && <MyPostsTab />}
            {activeTab === 'history' && <HistoryTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
