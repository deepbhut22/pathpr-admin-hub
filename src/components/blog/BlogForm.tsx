import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { BlogPostNew, TableData, ImageData, VideoData  } from '@/types';

// Import form tabs
import BasicInfoTab from './form-tabs/BasicInfoTab';
import ContentTab from './form-tabs/ContentTab';
import MediaTab from './form-tabs/MediaTab';
import SeoTab from './form-tabs/SeoTabs';

const emptyBlogPost: BlogPostNew = {
    _id: null,
    slug: '',
    title: '',
    content: '',
    status: 'draft',
    author: {
        // id: '',
        name: '',
        avatarUrl: '',
    },
    thumbnailUrl: '',
    excerpt: '',
    categories: [],
    tags: [],
    tableData: [],
    imageData: [],
    videoData: [],
    isFeatured: false,
    createdAt: '',
    updatedAt: '',
    publishedAt: '',
    seo: {
        metaTitle: '',
        metaDescription: '',
        metaKeywords: [],
        openGraphImageUrl: '',
    },
    readingTime: 0,
};

interface BlogFormProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    isEditing: boolean;
    initialData?: BlogPostNew;
    onSave: (blog: BlogPostNew) => void;
}

const BlogForm: React.FC<BlogFormProps> = ({
    isOpen,
    onOpenChange,
    isEditing,
    initialData,
    onSave,
}) => {
    const [formData, setFormData] = useState<BlogPostNew>(initialData || { ...emptyBlogPost });
    const [markdownPreview, setMarkdownPreview] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        // Handle nested properties
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData({
                ...formData,
                [parent]: {
                    ...formData[parent],
                    [child]: value,
                },
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleSelectChange = (name: string, value: string) => {
        // Handle nested properties
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData({
                ...formData,
                [parent]: {
                    ...formData[parent],
                    [child]: value,
                },
            });
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleArrayInputChange = (name: string, value: string) => {
        setFormData({
            ...formData,
            [name]: value.split(',').map((item) => item.trim()),
        });
    };

    const handleNestedArrayInputChange = (parent: string, name: string, value: string) => {
        setFormData({
            ...formData,
            [parent]: {
                ...formData[parent],
                [name]: value.split(',').map((item) => item.trim()),
            },
        });
    };

    const handleCheckboxChange = (name: string) => {
        setFormData({
            ...formData,
                [name]: !formData[name],
        });
    };

    const handleDateChange = (name: string, value: string) => {
        if (value) {
            setFormData({
                ...formData,
                [name]: new Date(value).toISOString(),
            });
        } else {
            setFormData({
                ...formData,
                [name]: '',
            });
        }
    };

    const generateSlug = () => {
        if (formData.title) {
            const slug = formData.title
                .toLowerCase()
                .replace(/[^\w\s]/gi, '')
                .replace(/\s+/g, '-');

            setFormData({
                ...formData,
                slug,
            });
        }
    };

    // Calculate reading time based on content length
    const calculateReadingTime = () => {
        const wordsPerMinute = 200; // Average reading speed
        const wordCount = formData.content.trim().split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / wordsPerMinute);

        setFormData({
            ...formData,
            readingTime: readingTime || 1, // Minimum 1 minute
        });
    };

    // Auto-populate SEO fields if they are empty and we have content
    const populateSeoFields = () => {
        const updatedSeo = { ...formData.seo };

        if (!updatedSeo.metaTitle && formData.title) {
            updatedSeo.metaTitle = formData.title;
        }

        if (!updatedSeo.metaDescription && formData.excerpt) {
            updatedSeo.metaDescription = formData.excerpt;
        }

        if ((!updatedSeo.metaKeywords || updatedSeo.metaKeywords.length === 0) && formData.tags && formData.tags.length > 0) {
            updatedSeo.metaKeywords = [...formData.tags];
        }

        if (!updatedSeo.openGraphImageUrl && formData.thumbnailUrl) {
            updatedSeo.openGraphImageUrl = formData.thumbnailUrl;
        }

        setFormData({
            ...formData,
            seo: updatedSeo,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const submissionData = {
            ...formData,
            updatedAt: new Date().toISOString(),
        };

        // If publishing, set publishedAt date
        if (submissionData.status === 'published' && !submissionData.publishedAt) {
            submissionData.publishedAt = new Date().toISOString();
        }

        try {
            if (isEditing && formData._id) {
                // In a real app, this would call to the API
                // const res = await api.put(`/admin/blogs/${formData.id}`, submissionData);
                // console.log('Updated blog:', res.data);
                onSave(submissionData);
                toast.success('Blog post updated successfully');
            } else {
                // In a real app, this would call to the API
                // const res = await api.post('/admin/blogs', submissionData);
                // console.log('New blog created:', res.data);
                onSave(submissionData);
                toast.success('Blog post created successfully');
            }

            // Reset form and close dialog
            onOpenChange(false);
        } catch (error) {
            console.error('Error saving blog post:', error);
            toast.error('Error saving blog post');
        }
    };

    React.useEffect(() => {
        // console.log('initialData', initialData);
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData(emptyBlogPost);
        }
    }, [initialData]);

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>
                        {isEditing ? 'Edit Blog Post' : 'Create New Blog Post'}
                    </DialogTitle>
                    <DialogDescription>
                        {isEditing
                            ? 'Make changes to your blog post below.'
                            : 'Enter the details of your new blog post.'}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4 py-4">
                    <Tabs defaultValue="basic" className="w-full">
                        <TabsList className="mb-4">
                            <TabsTrigger value="basic">Basic Info</TabsTrigger>
                            <TabsTrigger value="content">Content</TabsTrigger>
                            <TabsTrigger value="media">Media & Data</TabsTrigger>
                            <TabsTrigger value="seo">SEO</TabsTrigger>
                        </TabsList>

                        {/* Basic Info Tab */}
                        <TabsContent value="basic">
                            <BasicInfoTab
                                formData={formData}
                                handleInputChange={handleInputChange}
                                handleSelectChange={handleSelectChange}
                                handleArrayInputChange={handleArrayInputChange}
                                handleCheckboxChange={handleCheckboxChange}
                                handleDateChange={handleDateChange}
                                generateSlug={generateSlug}
                                calculateReadingTime={calculateReadingTime}
                            />
                        </TabsContent>

                        {/* Content Tab */}
                        <TabsContent value="content">
                            <ContentTab
                                content={formData.content}
                                markdownPreview={markdownPreview}
                                setMarkdownPreview={setMarkdownPreview}
                                handleInputChange={handleInputChange}
                                calculateReadingTime={calculateReadingTime}
                            />
                        </TabsContent>

                        {/* Media & Data Tab */}
                        <TabsContent value="media">
                            <MediaTab
                                tableData={formData.tableData as TableData[]}
                                imageData={formData.imageData as ImageData[]}
                                videoData={formData.videoData as VideoData[]}
                                onTablesChange={(tables) =>
                                    setFormData({ ...formData, tableData: tables })
                                }
                                onImagesChange={(images) =>
                                    setFormData({ ...formData, imageData: images })
                                }
                                onVideosChange={(videos) =>
                                    setFormData({ ...formData, videoData: videos })
                                }
                            />
                        </TabsContent>

                        {/* SEO Tab */}
                        <TabsContent value="seo">
                            <SeoTab
                                seo={formData.seo}
                                handleInputChange={handleInputChange}
                                handleNestedArrayInputChange={handleNestedArrayInputChange}
                                populateSeoFields={populateSeoFields}
                            />
                        </TabsContent>
                    </Tabs>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button type="submit">
                            {isEditing ? 'Update Blog Post' : 'Create Blog Post'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default BlogForm;