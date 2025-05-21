import React from 'react';
import { BlogPostNew } from '@/types';
import BlogDataTable from '@/components/blog/BlogDataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PenLine, Star } from 'lucide-react';

interface BlogListProps {
    blogs: BlogPostNew[];
    onEditBlog: (blog: BlogPostNew) => void;
    categories: string[];
}

const BlogList: React.FC<BlogListProps> = ({ blogs, onEditBlog, categories }) => {
    const [selectedCategory, setSelectedCategory] = React.useState('all');
    const [selectedStatus, setSelectedStatus] = React.useState('all');
    const [searchTerm, setSearchTerm] = React.useState('');

    // Filter blogs based on selected filters
    const filteredBlogs = blogs.filter((blog) => {
        // Filter by category
        if (selectedCategory !== 'all' && !blog.categories.includes(selectedCategory)) {
            return false;
        }

        // Filter by status
        if (selectedStatus !== 'all' && blog.status !== selectedStatus) {
            return false;
        }

        // Filter by search term
        if (searchTerm && !blog.title.toLowerCase().includes(searchTerm.toLowerCase())) {
            return false;
        }

        return true;
    });

    const columns = [
        {
            key: 'title',
            header: 'Title',
            cell: (blog: BlogPostNew) => (
                <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded overflow-hidden bg-gray-100">
                        <img
                            src={blog.thumbnailUrl || '/images/placeholder.jpg'}
                            alt={blog.title}
                            className="h-full w-full object-cover"
                        />
                    </div>
                    <div>
                        <div className="font-medium">{blog.title}</div>
                        <div className="text-sm text-gray-500">{blog.slug}</div>
                    </div>
                </div>
            ),
        },
        {
            key: 'author',
            header: 'Author',
            cell: (blog: BlogPostNew) => blog.author.name,
        },
        {
            key: 'categories',
            header: 'Categories',
            cell: (blog: BlogPostNew) => (
                <div className="flex flex-wrap gap-1">
                    {blog.categories.slice(0, 2).map((category, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                            {category}
                        </Badge>
                    ))}
                    {blog.categories.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                            +{blog.categories.length - 2}
                        </Badge>
                    )}
                </div>
            ),
        },
        {
            key: 'status',
            header: 'Status',
            cell: (blog: BlogPostNew) => (
                <Badge
                    className={
                        blog.status === 'published'
                            ? 'bg-green-100 text-green-800 hover:bg-green-200'
                            : blog.status === 'draft'
                                ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                                : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                    }
                >
                    {blog.status.charAt(0).toUpperCase() + blog.status.slice(1)}
                </Badge>
            ),
        },
        {
            key: 'date',
            header: 'Date',
            cell: (blog: BlogPostNew) => (
                <div className="flex flex-col">
                    <div className="text-sm">
                        {new Date(blog.publishedAt || blog.updatedAt).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-500">
                        {blog.readingTime} min read
                    </div>
                </div>
            ),
        },
        {
            key: 'featured',
            header: 'Featured',
            cell: (blog: BlogPostNew) => (
                <div className="flex items-center">
                    {blog.isFeatured && (
                        <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    )}
                </div>
            ),
        },
        {
            key: 'actions',
            header: 'Actions',
            cell: (blog: BlogPostNew) => (
                <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEditBlog(blog)}
                >
                    <PenLine size={16} className="mr-1" />
                    Edit
                </Button>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="w-full md:w-1/3">
                    <Label htmlFor="search" className="mb-2 block">Search</Label>
                    <Input
                        id="search"
                        placeholder="Search by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-full md:w-1/3">
                    <Label htmlFor="category" className="mb-2 block">Category</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                        <SelectTrigger id="category">
                            <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {categories.map((category) => (
                                <SelectItem key={category} value={category}>
                                    {category}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="w-full md:w-1/3">
                    <Label htmlFor="status" className="mb-2 block">Status</Label>
                    <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                        <SelectTrigger id="status">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {/* Results count */}
            <div className="text-sm text-gray-500">
                Showing {filteredBlogs.length} of {blogs.length} blog posts
            </div>

            {/* Blog Table */}
            <BlogDataTable
                data={filteredBlogs}
                columns={columns}
                keyExtractor={(blog: BlogPostNew) => blog.slug}
                emptyMessage="No blog posts found matching your filters."
            />
        </div>
    );
};

export default BlogList;