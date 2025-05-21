import React, { useState } from 'react';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ImageData } from '@/types';
import { PenLine, Plus, X } from 'lucide-react';

interface ImageEditorProps {
    images: ImageData[];
    onImagesChange: (images: ImageData[]) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ images, onImagesChange }) => {
    const [imageDataEditing, setImageDataEditing] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState<number | null>(null);
    const [imageData, setImageData] = useState<ImageData>({
        src: '',
        alt: '',
        caption: '',
        position: 'center',
    });

    const addNewImage = () => {
        setImageData({
            src: '',
            alt: '',
            caption: '',
            position: 'center',
        });
        setCurrentImageIndex(null);
        setImageDataEditing(true);
    };

    const editImage = (index: number) => {
        setImageData(images[index]);
        setCurrentImageIndex(index);
        setImageDataEditing(true);
    };

    const saveImageData = () => {
        const updatedImageData = [...images];

        if (currentImageIndex !== null) {
            // Edit existing image
            updatedImageData[currentImageIndex] = imageData;
        } else {
            // Add new image
            updatedImageData.push(imageData);
        }

        onImagesChange(updatedImageData);
        setImageDataEditing(false);
        resetImageEditor();
    };

    const removeImage = (index: number) => {
        const updatedImageData = [...images];
        updatedImageData.splice(index, 1);
        onImagesChange(updatedImageData);
    };

    const resetImageEditor = () => {
        setCurrentImageIndex(null);
        setImageData({
            src: '',
            alt: '',
            caption: '',
            position: 'center',
        });
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <Label className="text-lg font-medium">Images</Label>
                <Button
                    type="button"
                    variant="outline"
                    onClick={addNewImage}
                    size="sm"
                >
                    <Plus size={16} className="mr-1" />
                    Add Image
                </Button>
            </div>

            {/* Image List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {images && images.length > 0 ? (
                    images.map((image, index) => (
                        <Card key={index} className="p-4">
                            <div className="relative aspect-video mb-2 bg-gray-100 rounded overflow-hidden">
                                <img
                                    src={image.src || '/images/placeholder.jpg'}
                                    alt={image.alt}
                                    className="object-cover h-full w-full"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                                    }}
                                />
                            </div>
                            <div className="flex justify-between items-center">
                                <div className="text-sm truncate max-w-[200px]">
                                    {image.caption || image.alt || 'Image ' + (index + 1)}
                                </div>
                                <div className="flex space-x-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => editImage(index)}
                                    >
                                        <PenLine size={14} className="mr-1" />
                                        Edit
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeImage(index)}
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
                        No images added yet.
                    </div>
                )}
            </div>

            {/* Image Editor Dialog */}
            <Dialog open={imageDataEditing} onOpenChange={setImageDataEditing}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <DialogTitle>
                            {currentImageIndex !== null ? 'Edit Image' : 'Add New Image'}
                        </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="imageSrc">Image URL</Label>
                            <Input
                                id="imageSrc"
                                value={imageData.src}
                                onChange={(e) =>
                                    setImageData({
                                        ...imageData,
                                        src: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="imageAlt">Alt Text</Label>
                            <Input
                                id="imageAlt"
                                value={imageData.alt}
                                onChange={(e) =>
                                    setImageData({
                                        ...imageData,
                                        alt: e.target.value,
                                    })
                                }
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="imageCaption">Caption</Label>
                            <Input
                                id="imageCaption"
                                value={imageData.caption}
                                onChange={(e) =>
                                    setImageData({
                                        ...imageData,
                                        caption: e.target.value,
                                    })
                                }
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="imagePosition">Position</Label>
                            <Select
                                value={imageData.position}
                                onValueChange={(value: 'left' | 'center' | 'right' | 'full') =>
                                    setImageData({
                                        ...imageData,
                                        position: value as 'left' | 'center' | 'right',
                                    })
                                }
                            >
                                <SelectTrigger id="imagePosition">
                                    <SelectValue placeholder="Select position" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="left">Left</SelectItem>
                                    <SelectItem value="center">Center</SelectItem>
                                    <SelectItem value="right">Right</SelectItem>
                                    <SelectItem value="full">Full Width</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {imageData.src && (
                            <div className="relative aspect-video bg-gray-100 rounded overflow-hidden">
                                <img
                                    src={imageData.src}
                                    alt={imageData.alt || 'Preview'}
                                    className="object-contain h-full w-full"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                                    }}
                                />
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                                setImageDataEditing(false);
                                resetImageEditor();
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={saveImageData}
                        >
                            Save Image
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ImageEditor;