import { useAuth } from '@/contexts/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, GraduationCap, BookOpen, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      description: '+12% from last month',
      icon: Users,
      color: 'text-blue-600',
    },
    {
      title: 'Active Courses',
      value: '42',
      description: '+3 new this month',
      icon: GraduationCap,
      color: 'text-green-600',
    },
    {
      title: 'Enrollments',
      value: '5,678',
      description: '+23% from last month',
      icon: BookOpen,
      color: 'text-purple-600',
    },
    {
      title: 'Completion Rate',
      value: '78%',
      description: '+5% improvement',
      icon: TrendingUp,
      color: 'text-orange-600',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user?.fullName}. Here's what's happening with your platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest user registrations and course enrollments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">John Doe registered</p>
                  <p className="text-sm text-muted-foreground">2 minutes ago</p>
                </div>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">New User</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Sarah Smith enrolled in Digital Marketing</p>
                  <p className="text-sm text-muted-foreground">15 minutes ago</p>
                </div>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Enrollment</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Mike Johnson completed Web Development</p>
                  <p className="text-sm text-muted-foreground">1 hour ago</p>
                </div>
                <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">Completion</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <a href="/admin/users" className="block p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                <h3 className="font-medium">Manage Users</h3>
                <p className="text-sm text-muted-foreground">View, edit, and manage user accounts</p>
              </a>
              <a href="/admin/courses" className="block p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                <h3 className="font-medium">Manage Courses</h3>
                <p className="text-sm text-muted-foreground">Create and edit course content</p>
              </a>
              <a href="/admin/analytics" className="block p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                <h3 className="font-medium">View Analytics</h3>
                <p className="text-sm text-muted-foreground">Track platform usage and performance</p>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
