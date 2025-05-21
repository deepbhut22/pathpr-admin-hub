import React, { useState } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { VideoData } from '@/types';
import { PenLine, Plus, X, Eye } from 'lucide-react';

interface VideoEditorProps {
    videos: VideoData[];
    onVideosChange: (videos: VideoData[]) => void;
}

const VideoEditor: React.FC<VideoEditorProps> = ({ videos, onVideosChange }) => {
    const [videoDataEditing, setVideoDataEditing] = useState(false);
    const [currentVideoIndex, setCurrentVideoIndex] = useState<number | null>(null);
    const [videoData, setVideoData] = useState<VideoData>({
        url: '',
        type: 'youtube',
        caption: '',
    });

    const addNewVideo = () => {
        setVideoData({
            url: '',
            type: 'youtube',
            caption: '',
        });
        setCurrentVideoIndex(null);
        setVideoDataEditing(true);
    };

    const editVideo = (index: number) => {
        setVideoData(videos[index]);
        setCurrentVideoIndex(index);
        setVideoDataEditing(true);
    };

    const saveVideoData = () => {
        const updatedVideoData = [...videos];

        if (currentVideoIndex !== null) {
            // Edit existing video
            updatedVideoData[currentVideoIndex] = videoData;
        } else {
            // Add new video
            updatedVideoData.push(videoData);
        }

        onVideosChange(updatedVideoData);
        setVideoDataEditing(false);
        resetVideoEditor();
    };

    const removeVideo = (index: number) => {
        const updatedVideoData = [...videos];
        updatedVideoData.splice(index, 1);
        onVideosChange(updatedVideoData);
    };

    const resetVideoEditor = () => {
        setCurrentVideoIndex(null);
        setVideoData({
            url: '',
            type: 'youtube',
            caption: '',
        });
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Label className="text-lg font-medium">Videos</Label>
                <Button
                    type="button"
                    variant="outline"
                    onClick={addNewVideo}
                    size="sm"
                >
                    <Plus size={16} className="mr-1" />
                    Add Video
                </Button>
            </div>

            {/* Video List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {videos && videos.length > 0 ? (
                    videos.map((video, index) => (
                        <Card key={index} className="p-4">
                            <div className="relative aspect-video mb-2 bg-black rounded overflow-hidden flex items-center justify-center">
                                <Eye size={32} className="text-white opacity-50" />
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="text-sm truncate max-w-[200px]">
                                    {video.caption ||
                                        (video.type === 'youtube' ? 'YouTube Video' : 'Video') +
                                        ' ' + (index + 1)}
                                </div>
                                <div className="flex space-x-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => editVideo(index)}
                                    >
                                        <PenLine size={14} className="mr-1" />
                                        Edit
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeVideo(index)}
                                    >
                                        <X size={14} className="mr-1" />
                                        Remove
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="text-center py-4 col-span-2 text-gray-500">
                        No videos added yet.
                    </div>
                )}
            </div>

            {/* Video Editor Dialog */}
            <Dialog open={videoDataEditing} onOpenChange={setVideoDataEditing}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>
                            {currentVideoIndex !== null ? 'Edit Video' : 'Add New Video'}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="videoType">Video Type</Label>
                            <Select
                                value={videoData.type}
                                onValueChange={(value: 'youtube' | 'vimeo' | 'mp4') =>
                                    setVideoData({
                                        ...videoData,
                                        type: value,
                                    })
                                }
                            >
                                <SelectTrigger id="videoType">
                                    <SelectValue placeholder="Select video type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="youtube">YouTube</SelectItem>
                                    <SelectItem value="vimeo">Vimeo</SelectItem>
                                    <SelectItem value="mp4">MP4 URL</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="videoUrl">
                                {videoData.type === 'youtube' || videoData.type === 'vimeo'
                                    ? 'Video ID'
                                    : 'Video URL'}
                            </Label>
                            <Input
                                id="videoUrl"
                                value={videoData.url}
                                onChange={(e) =>
                                    setVideoData({
                                        ...videoData,
                                        url: e.target.value,
                                    })
                                }
                                required
                            />
                            {(videoData.type === 'youtube' || videoData.type === 'vimeo') && (
                                <p className="text-xs text-gray-500">
                                    {videoData.type === 'youtube'
                                        ? 'Enter only the YouTube video ID (e.g., dQw4w9WgXcQ)'
                                        : 'Enter only the Vimeo video ID (e.g., 76979871)'}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="videoCaption">Caption</Label>
                            <Input
                                id="videoCaption"
                                value={videoData.caption}
                                onChange={(e) =>
                                    setVideoData({
                                        ...videoData,
                                        caption: e.target.value,
                                    })
                                }
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                                setVideoDataEditing(false);
                                resetVideoEditor();
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={saveVideoData}
                        >
                            Save Video
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default VideoEditor;