import React from 'react';
import { 
  TrendingUp, 
  FolderOpen, 
  CheckSquare, 
  MessageSquare,
  Calendar,
  Activity,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../store/useStore.ts';
import StatCard from '../components/UI/StatCard.tsx';
import CampaignChart from '../components/UI/CampaignChart.tsx';
import ProductivityWidget from '../components/UI/ProductivityWidget.tsx';
import QuickActions from '../components/UI/QuickActions.tsx';
import RecentFiles from '../components/UI/RecentFiles.tsx';
import { format, isToday, isTomorrow } from 'date-fns';

export default function Dashboard() {
  const { projects, tasks, activities, currentUser, campaignMetrics, teamProductivity } = useStore();

  const completedTasks = tasks.filter(task => task.status === 'Done').length;
  const pendingTasks = tasks.filter(task => task.status !== 'Done').length;
  const activeProjects = projects.filter(project => project.status === 'Active').length;

  const upcomingDeadlines = [...projects, ...tasks]
    .map(item => ({
      name: 'name' in item ? item.name : item.title,
      deadline: 'deadline' in item ? item.deadline : item.dueDate,
      type: 'deadline' in item ? 'project' : 'task'
    }))
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5);

  const getDeadlineLabel = (deadline: string) => {
    const date = new Date(deadline);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'MMM dd');
  };

  return (
    <div className="p-6 bg-dark-950 min-h-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-100 mb-2">
          Good morning, {currentUser.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-dark-400">Here's what's happening with your team today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Active Campaigns"
          value={activeProjects}
          icon={TrendingUp}
          change="+12% from last month"
          changeType="positive"
          gradient="from-neon-600 to-neon-500"
        />
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={FolderOpen}
          change="+3 new this week"
          changeType="positive"
          gradient="from-accent-600 to-accent-500"
        />
        <StatCard
          title="Pending Tasks"
          value={pendingTasks}
          icon={CheckSquare}
          change={`${completedTasks} completed`}
          changeType="neutral"
          gradient="from-purple-600 to-purple-500"
        />
        <StatCard
          title="Messages"
          value="24"
          icon={MessageSquare}
          change="3 unread"
          changeType="neutral"
          gradient="from-orange-600 to-orange-500"
        />
      </div>

      {/* Quick Actions */}
      <div className="mb-8">
        <QuickActions />
      </div>

      {/* Charts and Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <CampaignChart data={campaignMetrics} />
        <ProductivityWidget 
          completedThisWeek={teamProductivity.completedThisWeek}
          pendingTasks={teamProductivity.pendingTasks}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-dark-800 rounded-xl shadow-sm border border-dark-700">
            <div className="p-6 border-b border-dark-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Activity className="w-5 h-5 text-neon-500 mr-2" />
                  <h2 className="text-lg font-semibold text-dark-100">Recent Activity</h2>
                </div>
                <button className="text-sm text-neon-400 hover:text-neon-300 font-medium">
                  View all
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <img
                      src={activity.user.avatar}
                      alt={activity.user.name}
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-dark-100">
                        <span className="font-medium">{activity.user.name}</span>{' '}
                        {activity.action}{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-xs text-dark-400 mt-1">
                        {format(new Date(activity.timestamp), 'MMM dd, h:mm a')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div>
          <div className="bg-dark-800 rounded-xl shadow-sm border border-dark-700 mb-8">
            <div className="p-6 border-b border-dark-700">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 text-accent-500 mr-2" />
                <h2 className="text-lg font-semibold text-dark-100">Upcoming Deadlines</h2>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {upcomingDeadlines.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-dark-700 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark-100 truncate">{item.name}</p>
                      <p className="text-xs text-dark-400 capitalize">{item.type}</p>
                    </div>
                    <div className="flex items-center text-sm text-dark-300">
                      <span className={`${
                        getDeadlineLabel(item.deadline) === 'Today' ? 'text-red-400 font-medium' :
                        getDeadlineLabel(item.deadline) === 'Tomorrow' ? 'text-orange-400 font-medium' :
                        'text-dark-300'
                      }`}>
                        {getDeadlineLabel(item.deadline)}
                      </span>
                      <ArrowRight className="w-4 h-4 ml-2 text-dark-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Recent Files */}
          <RecentFiles />
        </div>
      </div>
    </div>
  );
}