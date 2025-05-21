import React from 'react';
import { TableData, ImageData, VideoData } from '@/types';
import TableEditor from '@/components/blog/editor/TableEditor';
import ImageEditor from '@/components/blog/editor/ImageEditor';
import VideoEditor from '@/components/blog/editor/VideoEditor';

interface MediaTabProps {
    tableData: TableData[];
    imageData: ImageData[];
    videoData: VideoData[];
    onTablesChange: (tables: TableData[]) => void;
    onImagesChange: (images: ImageData[]) => void;
    onVideosChange: (videos: VideoData[]) => void;
}

const MediaTab: React.FC<MediaTabProps> = ({
    tableData,
    imageData,
    videoData,
    onTablesChange,
    onImagesChange,
    onVideosChange,
}) => {
    return (
        <div className="space-y-8">
            <TableEditor
                tables={tableData}
                onTablesChange={onTablesChange}
            />

            <ImageEditor
                images={imageData}
                onImagesChange={onImagesChange}
            />

            <VideoEditor
                videos={videoData}
                onVideosChange={onVideosChange}
            />
        </div>
    );
};

export default MediaTab;    