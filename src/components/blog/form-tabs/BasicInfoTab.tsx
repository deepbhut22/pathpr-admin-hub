import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { BlogPostNew } from '@/types';

interface BasicInfoTabProps {
    formData: BlogPostNew;
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleSelectChange: (name: string, value: string) => void;
    handleArrayInputChange: (name: string, value: string) => void;
    handleCheckboxChange: (name: string) => void;
    handleDateChange: (name: string, value: string) => void;
    generateSlug: () => void;
    calculateReadingTime: () => void;
}

const BasicInfoTab: React.FC<BasicInfoTabProps> = ({
    formData,
    handleInputChange,
    handleSelectChange,
    handleArrayInputChange,
    handleCheckboxChange,
    handleDateChange,
    generateSlug,
    calculateReadingTime,
}) => {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    onBlur={generateSlug}
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="slug">Slug</Label>
                    <div className="flex space-x-2">
                        <Input
                            id="slug"
                            name="slug"
                            value={formData.slug}
                            onChange={handleInputChange}
                            required
                        />
                        <Button
                            type="button"
                            variant="outline"
                            onClick={generateSlug}
                            className="whitespace-nowrap"
                        >
                            Generate
                        </Button>
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select
                        value={formData.status}
                        onValueChange={(value) => handleSelectChange('status', value)}
                    >
                        <SelectTrigger id="status">
                            <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                            <SelectItem value="archived">Archived</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="thumbnailUrl">Thumbnail URL</Label>
                <Input
                    id="thumbnailUrl"
                    name="thumbnailUrl"
                    value={formData.thumbnailUrl}
                    onChange={handleInputChange}
                    required
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="excerpt">Excerpt</Label>
                <Textarea
                    id="excerpt"
                    name="excerpt"
                    value={formData.excerpt}
                    onChange={handleInputChange}
                    required
                    className="resize-none h-20"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="author.name">Author Name</Label>
                    <Input
                        id="author.name"
                        name="author.name"
                        value={formData.author.name}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                {/* <div className="space-y-2">
                    <Label htmlFor="author.id">Author ID</Label>
                    <Input
                        id="author.id"
                        name="author.id"
                        value={formData.author.id}
                        onChange={handleInputChange}
                        required
                    />
                </div> */}

                <div className="space-y-2">
                    <Label htmlFor="author.avatarUrl">Author Avatar</Label>
                    <Input
                        id="author.avatarUrl"
                        name="author.avatarUrl"
                        value={formData.author.avatarUrl}
                        onChange={handleInputChange}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="categories">Categories (comma separated)</Label>
                    <Input
                        id="categories"
                        name="categories"
                        value={formData.categories ? formData.categories.join(', ') : ''}
                        onChange={(e) => handleArrayInputChange('categories', e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="tags">Tags (comma separated)</Label>
                    <Input
                        id="tags"
                        name="tags"
                        value={formData.tags ? formData.tags.join(', ') : ''}
                        onChange={(e) => handleArrayInputChange('tags', e.target.value)}
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="readingTime">Reading Time (minutes)</Label>
                    <div className="flex space-x-2">
                        <Input
                            id="readingTime"
                            name="readingTime"
                            type="number"
                            min="1"
                            value={formData.readingTime}
                            onChange={handleInputChange}
                        />
                        <Button
                            type="button"
                            variant="outline"
                            onClick={calculateReadingTime}
                            className="whitespace-nowrap"
                        >
                            Calculate
                        </Button>
                    </div>
                </div>

                <div className="space-y-2 flex items-center pt-6">
                    <Switch
                        id="isFeatured"
                        checked={formData.isFeatured}
                        onCheckedChange={() => handleCheckboxChange('isFeatured')}
                    />
                    <Label htmlFor="isFeatured" className="ml-2">
                        Featured Post
                    </Label>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="createdAt">Created Date</Label>
                    <Input
                        id="createdAt"
                        name="createdAt"
                        type="datetime-local"
                        value={formData.createdAt ? new Date(formData.createdAt).toISOString().substring(0, 16) : ''}
                        onChange={(e) => handleDateChange('createdAt', e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="updatedAt">Updated Date</Label>
                    <Input
                        id="updatedAt"
                        name="updatedAt"
                        type="datetime-local"
                        value={formData.updatedAt ? new Date(formData.updatedAt).toISOString().substring(0, 16) : ''}
                        onChange={(e) => handleDateChange('updatedAt', e.target.value)}
                        required
                    />
                </div>

                <div className="space-y-2">
                    <Label htmlFor="publishedAt">Published Date</Label>
                    <Input
                        id="publishedAt"
                        name="publishedAt"
                        type="datetime-local"
                        value={formData.publishedAt ? new Date(formData.publishedAt).toISOString().substring(0, 16) : ''}
                        onChange={(e) => handleDateChange('publishedAt', e.target.value)}
                    />
                </div>
            </div>
        </div>
    );
};

export default BasicInfoTab;