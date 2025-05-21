import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { BlogPostNew } from '@/types';

interface SeoTabProps {
    seo: BlogPostNew['seo'];
    handleInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    handleNestedArrayInputChange: (parent: string, name: string, value: string) => void;
    populateSeoFields: () => void;
}

const SeoTab: React.FC<SeoTabProps> = ({
    seo,
    handleInputChange,
    handleNestedArrayInputChange,
    populateSeoFields,
}) => {
    return (
        <div className="space-y-4">
            <div className="flex justify-end mb-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={populateSeoFields}
                >
                    Auto-populate from content
                </Button>
            </div>

            <div className="space-y-2">
                <Label htmlFor="seo.metaTitle">Meta Title</Label>
                <Input
                    id="seo.metaTitle"
                    name="seo.metaTitle"
                    value={seo?.metaTitle || ''}
                    onChange={handleInputChange}
                />
                <div className="text-xs text-gray-500">
                    {seo?.metaTitle?.length || 0}/60 characters
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="seo.metaDescription">Meta Description</Label>
                <Textarea
                    id="seo.metaDescription"
                    name="seo.metaDescription"
                    value={seo?.metaDescription || ''}
                    onChange={handleInputChange}
                    className="resize-none h-20"
                />
                <div className="text-xs text-gray-500">
                    {seo?.metaDescription?.length || 0}/160 characters
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="seo.metaKeywords">Meta Keywords (comma separated)</Label>
                <Input
                    id="seo.metaKeywords"
                    name="seo.metaKeywords"
                    value={seo?.metaKeywords ? seo?.metaKeywords.join(', ') : ''}
                    onChange={(e) => handleNestedArrayInputChange('seo', 'metaKeywords', e.target.value)}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="seo.openGraphImageUrl">OpenGraph Image URL</Label>
                <Input
                    id="seo.openGraphImageUrl"
                    name="seo.openGraphImageUrl"
                    value={seo?.openGraphImageUrl || ''}
                    onChange={handleInputChange}
                />
            </div>

            {/* SEO Preview Card */}
            <Card className="p-4 mt-4">
                <h4 className="text-sm font-medium mb-2">Search Engine Preview</h4>
                <div className="space-y-1">
                    <div className="text-blue-600 text-lg font-medium truncate">
                        {seo?.metaTitle || 'Page Title'}
                    </div>
                    <div className="text-green-700 text-sm">
                        {'https://pathpr.ca/blog-list/post-slug'}
                    </div>
                    <div className="text-gray-600 text-sm line-clamp-2">
                        {seo?.metaDescription || 'Page description goes here...'}
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default SeoTab;