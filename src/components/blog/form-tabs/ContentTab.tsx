import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';

interface ContentTabProps {
    content: string;
    markdownPreview: boolean;
    setMarkdownPreview: (value: boolean) => void;
    handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    calculateReadingTime: () => void;
}

const ContentTab: React.FC<ContentTabProps> = ({
    content,
    markdownPreview,
    setMarkdownPreview,
    handleInputChange,
    calculateReadingTime,
}) => {
    return (
        <div className="space-y-4">
            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <Label htmlFor="content">Blog Content</Label>
                    <div className="flex items-center space-x-2">
                        <Label htmlFor="markdownPreview" className="text-sm">Preview</Label>
                        <Switch
                            id="markdownPreview"
                            checked={markdownPreview}
                            onCheckedChange={setMarkdownPreview}
                        />
                    </div>
                </div>

                {markdownPreview ? (
                    <div className="border rounded-md p-4 h-96 overflow-y-auto prose max-w-none">
                        {/* This would be where you render markdown preview - in a real app, use a markdown renderer */}
                        <div dangerouslySetInnerHTML={{ __html: content }} />
                    </div>
                ) : (
                    <Textarea
                        id="content"
                        name="content"
                        value={content}
                        onChange={handleInputChange}
                        onBlur={calculateReadingTime}
                        required
                        className="resize-none h-96 font-mono"
                    />
                )}
                <div className="text-xs text-gray-500 mt-1">
                    Markdown is supported. {content.length} characters.
                </div>
            </div>
        </div>
    );
};

export default ContentTab;