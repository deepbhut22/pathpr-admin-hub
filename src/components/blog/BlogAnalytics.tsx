import React from 'react';
import { Card } from '@/components/ui/card';
import { BlogPostNew } from '@/types';

interface BlogAnalyticsProps {
    blogs: BlogPostNew[];
}

const BlogAnalytics: React.FC<BlogAnalyticsProps> = ({ blogs }) => {
    // Calculate analytics data
    const totalBlogs = blogs.length;
    const publishedBlogs = blogs.filter(blog => blog.status === 'published').length;
    const draftBlogs = blogs.filter(blog => blog.status === 'draft').length;
    const archivedBlogs = blogs.filter(blog => blog.status === 'archived').length;
    const featuredBlogs = blogs.filter(blog => blog.isFeatured).length;

    // Get top categories
    const categoryCounts: Record<string, number> = {};
    blogs.forEach(blog => {
        blog.categories.forEach(category => {
            categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });
    });

    const topCategories = Object.entries(categoryCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="p-4">
                    <h3 className="text-lg font-medium text-gray-700">Total Posts</h3>
                    <p className="text-4xl font-bold mt-2">{totalBlogs}</p>
                </Card>
                <Card className="p-4">
                    <h3 className="text-lg font-medium text-gray-700">Published</h3>
                    <p className="text-4xl font-bold mt-2 text-green-600">{publishedBlogs}</p>
                </Card>
                <Card className="p-4">
                    <h3 className="text-lg font-medium text-gray-700">Drafts</h3>
                    <p className="text-4xl font-bold mt-2 text-yellow-600">{draftBlogs}</p>
                </Card>
                <Card className="p-4">
                    <h3 className="text-lg font-medium text-gray-700">Featured</h3>
                    <p className="text-4xl font-bold mt-2 text-blue-600">{featuredBlogs}</p>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-lg font-medium mb-4">Top Categories</h3>
                    <div className="space-y-4">
                        {topCategories.map(([category, count]) => (
                            <div key={category} className="flex justify-between items-center">
                                <span>{category}</span>
                                <div className="flex items-center">
                                    <span className="font-medium mr-2">{count}</span>
                                    <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-blue-500 rounded-full"
                                            style={{ width: `${(count / totalBlogs) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6">
                    <h3 className="text-lg font-medium mb-4">Content Overview</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span>Status Distribution</span>
                            <div className="w-40 h-4 bg-gray-200 rounded-full overflow-hidden flex">
                                <div
                                    className="h-full bg-green-500"
                                    style={{ width: `${(publishedBlogs / totalBlogs) * 100}%` }}
                                    title={`Published: ${publishedBlogs}`}
                                ></div>
                                <div
                                    className="h-full bg-yellow-500"
                                    style={{ width: `${(draftBlogs / totalBlogs) * 100}%` }}
                                    title={`Drafts: ${draftBlogs}`}
                                ></div>
                                <div
                                    className="h-full bg-gray-500"
                                    style={{ width: `${(archivedBlogs / totalBlogs) * 100}%` }}
                                    title={`Archived: ${archivedBlogs}`}
                                ></div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="text-center">
                                <p className="text-2xl font-bold">{Math.round(blogs.reduce((acc, blog) => acc + blog.readingTime, 0) / blogs.length)}</p>
                                <p className="text-sm text-gray-500">Avg. Reading Time</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold">{blogs.filter(blog => blog.imageData && blog.imageData.length > 0).length}</p>
                                <p className="text-sm text-gray-500">With Images</p>
                            </div>
                            <div className="text-center">
                                <p className="text-2xl font-bold">{blogs.filter(blog => blog.videoData && blog.videoData.length > 0).length}</p>
                                <p className="text-sm text-gray-500">With Videos</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            <div className="text-center text-gray-500 text-sm pt-4">
                <p>Analytics data is based on current blog content. Connect to a real analytics provider for user engagement metrics.</p>
            </div>
        </div>
    );
};

export default BlogAnalytics;