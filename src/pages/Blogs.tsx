import React, { useState, useEffect } from 'react';
import { BlogPostNew } from '@/types';
import { Button } from '@/components/ui/button';
import { BarChart, Plus } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/utils/axios';

// Import components
import BlogList from '@/components/blog/BlogList';
import BlogForm from '@/components/blog/BlogForm';
import BlogAnalytics from '@/components/blog/BlogAnalytics';
import LoadingSpinner from '@/components/ui/LoadinSpinner';

// Import Mock data for development (remove in production)
// import { blogPostsData } from '@/data/mockData';

const BlogManagement: React.FC = () => {
    const [blogs, setBlogs] = useState<BlogPostNew[]>([]);
    const [formOpen, setFormOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentTab, setCurrentTab] = useState('list');
    const [currentBlog, setCurrentBlog] = useState<BlogPostNew | undefined>(undefined);
    const [isLoading, setIsLoading] = useState(false);

    // Extract unique categories for filters
    const categories = Array.from(
        new Set(blogs.flatMap((blog) => blog.categories))
    ).sort();

    const handleEdit = (blog: BlogPostNew) => {
        // console.log('blog', blog);
        setCurrentBlog(blog);
        setIsEditing(true);
        setFormOpen(true);
    };

    const handleNewBlog = () => {
        setCurrentBlog(undefined);
        setIsEditing(false);
        setFormOpen(true);
    };

    const handleSaveBlog = async (blogData: BlogPostNew) => {
        setIsLoading(true);
        if (isEditing && blogData._id) {
            const updatedBlog = await api.put(`/admin/blog/${blogData._id}`, blogData);
            
            setBlogs([]);
        } else {
            // Create new blog with a generated ID
            const res = await api.post('/admin/blog', blogData);
            console.log('res', res);
            

            setBlogs([]);
        }

        setFormOpen(false);
        setCurrentBlog(undefined);
        setIsLoading(false);
    };

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const res = await api.get('/admin/blog');
                setBlogs(res.data);
            } catch (error) {
                console.error('Error fetching blogs:', error);
                // For development: use mock data if API fails
                // setBlogs(blogPostsData);
                toast.error('Error fetching blogs. Using mock data for development.');
            }
        };
        fetchBlogs();
    }, [isLoading]);

    if (isLoading) {
        return (
            <div className='flex justify-center items-center h-screen'>
                <LoadingSpinner size='large' message='Loading Blogs'/>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-900">Blog Management</h1>
                <div className="flex space-x-4">
                    <Button
                        variant={currentTab === 'analytics' ? 'default' : 'outline'}
                        onClick={() => setCurrentTab('analytics')}
                    >
                        <BarChart size={16} className="mr-1" />
                        Analytics
                    </Button>
                    <Button
                        variant={currentTab === 'list' ? 'default' : 'outline'}
                        onClick={() => setCurrentTab('list')}
                    >
                        Blog List
                    </Button>
                    <Button
                        onClick={handleNewBlog}
                        className="bg-primary"
                    >
                        <Plus size={16} className="mr-1" />
                        New Blog Post
                    </Button>
                </div>
            </div>

            {/* Main Content Area */}
            {currentTab === 'list' ? (
                <BlogList
                    blogs={blogs}
                    onEditBlog={handleEdit}
                    categories={categories}
                />
            ) : (
                <BlogAnalytics blogs={blogs} />
            )}

            {/* Blog Form Dialog */}
            <BlogForm
                isOpen={formOpen}
                onOpenChange={setFormOpen}
                isEditing={isEditing}
                initialData={currentBlog}
                onSave={handleSaveBlog}
            />
        </div>
    );
};

export default BlogManagement;