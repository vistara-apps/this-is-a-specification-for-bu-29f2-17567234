"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  usePrimaryButton,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useMemo } from "react";
import { TaskCard } from "./components/TaskCard";
import { ActionButton } from "./components/ActionButton";
import { FilterBar } from "./components/FilterBar";
import { TaskPostModal } from "./components/TaskPostModal";
import { mockTasks } from "./data/mockData";
import { Task, TaskCategory } from "./types";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showPostModal, setShowPostModal] = useState(false);
  const [activeView, setActiveView] = useState<'browse' | 'my-tasks'>('browse');
  
  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  // Filter tasks based on category and search
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesCategory = selectedCategory === 'all' || task.category === selectedCategory;
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [tasks, selectedCategory, searchTerm]);

  // Primary button for posting tasks
  usePrimaryButton(
    { text: 'Post New Task' },
    () => setShowPostModal(true)
  );

  const handleAddFrame = async () => {
    const result = await addFrame();
    if (result) {
      console.log('Frame added:', result.url, result.token);
    }
  };

  const handleApplyToTask = (taskId: string) => {
    // In a real app, this would make an API call
    console.log('Applying to task:', taskId);
    alert('Application submitted! The task poster will be notified.');
  };

  const handlePostTask = (taskData: any) => {
    const newTask: Task = {
      taskId: Date.now().toString(),
      posterId: 'current-user',
      ...taskData,
      status: 'Open' as const,
      timestampCreated: new Date().toISOString(),
      timestampExpires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      poster: {
        farcasterId: 'current-user',
        displayName: 'You',
        profileUrl: '#'
      }
    };
    setTasks(prev => [newTask, ...prev]);
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="w-full max-w-md mx-auto px-4 py-3">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-bold text-text">GigLocal</h1>
            <p className="text-sm text-muted">Your community marketplace</p>
          </div>
          
          <div className="flex items-center gap-3">
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit text-sm" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
            
            {context && !context.client.added && (
              <ActionButton
                variant="ghost"
                size="sm"
                onClick={handleAddFrame}
                icon={<span className="text-primary">+</span>}
              >
                Save
              </ActionButton>
            )}
          </div>
        </header>

        {/* Navigation */}
        <div className="flex gap-2 mb-6">
          <ActionButton
            variant={activeView === 'browse' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setActiveView('browse')}
          >
            Browse Tasks
          </ActionButton>
          <ActionButton
            variant={activeView === 'my-tasks' ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setActiveView('my-tasks')}
          >
            My Tasks
          </ActionButton>
        </div>

        {/* Content */}
        <main className="pb-20">
          {activeView === 'browse' && (
            <>
              {/* Filters */}
              <div className="mb-6">
                <FilterBar
                  selectedCategory={selectedCategory}
                  onCategoryChange={setSelectedCategory}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              </div>

              {/* Stats */}
              <div className="bg-surface rounded-lg p-4 mb-6 border border-gray-200">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-xl font-bold text-primary">{filteredTasks.length}</div>
                    <div className="text-sm text-muted">Available</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-accent">12</div>
                    <div className="text-sm text-muted">Completed</div>
                  </div>
                  <div>
                    <div className="text-xl font-bold text-text">$450</div>
                    <div className="text-sm text-muted">Earned</div>
                  </div>
                </div>
              </div>

              {/* Task List */}
              <div className="space-y-4">
                {filteredTasks.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="text-muted mb-2">No tasks found</div>
                    <div className="text-sm text-muted">Try adjusting your filters</div>
                  </div>
                ) : (
                  filteredTasks.map((task) => (
                    <TaskCard
                      key={task.taskId}
                      task={task}
                      variant="compact"
                      onApply={handleApplyToTask}
                    />
                  ))
                )}
              </div>
            </>
          )}

          {activeView === 'my-tasks' && (
            <div className="space-y-4">
              <div className="bg-surface rounded-lg p-4 border border-gray-200">
                <h3 className="font-bold text-text mb-2">Your Posted Tasks</h3>
                <p className="text-sm text-muted">Manage your active task postings</p>
              </div>
              
              {tasks.filter(task => task.posterId === 'current-user').length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-muted mb-2">No tasks posted yet</div>
                  <div className="text-sm text-muted">Use the "Post New Task" button to get started</div>
                </div>
              ) : (
                tasks
                  .filter(task => task.posterId === 'current-user')
                  .map((task) => (
                    <TaskCard
                      key={task.taskId}
                      task={task}
                      variant="detailed"
                    />
                  ))
              )}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 p-4">
          <div className="w-full max-w-md mx-auto flex justify-center">
            <ActionButton
              variant="ghost"
              size="sm"
              onClick={() => openUrl("https://base.org/builders/minikit")}
            >
              Built on Base with MiniKit
            </ActionButton>
          </div>
        </footer>

        {/* Post Task Modal */}
        <TaskPostModal
          isOpen={showPostModal}
          onClose={() => setShowPostModal(false)}
          onSubmit={handlePostTask}
        />
      </div>
    </div>
  );
}
