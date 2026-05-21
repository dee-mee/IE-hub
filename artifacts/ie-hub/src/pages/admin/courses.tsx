import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Plus, Edit, Trash2, Eye, Users, Clock } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';

interface Course {
  id: number;
  title: string;
  description: string;
  level: string;
  duration: string;
  enrollmentCount: number;
  status: 'active' | 'inactive' | 'draft';
  createdAt: string;
}

export default function AdminCourses() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data: courses = [], isLoading } = useQuery({
    queryKey: ['admin', 'courses'],
    queryFn: async (): Promise<Course[]> => {
      // Mock data for now - replace with actual API call
      return [
        {
          id: 1,
          title: 'Introduction to Web Development',
          description: 'Learn the basics of HTML, CSS, and JavaScript',
          level: 'Beginner',
          duration: '8 weeks',
          enrollmentCount: 156,
          status: 'active',
          createdAt: '2024-01-15'
        },
        {
          id: 2,
          title: 'Advanced React Development',
          description: 'Master React hooks, state management, and performance',
          level: 'Advanced',
          duration: '12 weeks',
          enrollmentCount: 89,
          status: 'active',
          createdAt: '2024-02-20'
        },
        {
          id: 3,
          title: 'Digital Marketing Fundamentals',
          description: 'Learn SEO, social media marketing, and analytics',
          level: 'Intermediate',
          duration: '6 weeks',
          enrollmentCount: 234,
          status: 'active',
          createdAt: '2024-03-10'
        },
        {
          id: 4,
          title: 'Data Science with Python',
          description: 'Introduction to data analysis and machine learning',
          level: 'Intermediate',
          duration: '10 weeks',
          enrollmentCount: 67,
          status: 'draft',
          createdAt: '2024-04-05'
        },
      ];
    },
  });

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    course.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStatusChange = (courseId: number, newStatus: 'active' | 'inactive' | 'draft') => {
    // TODO: Implement status change API call
    console.log(`Changing status for course ${courseId} to ${newStatus}`);
  };

  const handleDeleteCourse = (courseId: number) => {
    // TODO: Implement course deletion API call
    console.log(`Deleting course ${courseId}`);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-green-100 text-green-800">Active</Badge>;
      case 'inactive':
        return <Badge className="bg-red-100 text-red-800">Inactive</Badge>;
      case 'draft':
        return <Badge className="bg-gray-100 text-gray-800">Draft</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Management</h1>
            <p className="text-gray-600">Create and manage e-learning courses</p>
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Create Course
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>All Courses</CardTitle>
              <CardDescription>Manage course content and settings</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Loading courses...</div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Enrollments</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCourses.map((course) => (
                  <TableRow key={course.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{course.title}</div>
                        <div className="text-sm text-gray-500 line-clamp-1">{course.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{course.level}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        {course.duration}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4 text-gray-400" />
                        {course.enrollmentCount}
                      </div>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(course.status)}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(
                            course.id,
                            course.status === 'active' ? 'inactive' : 'active'
                          )}
                        >
                          {course.status === 'active' ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDeleteCourse(course.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
