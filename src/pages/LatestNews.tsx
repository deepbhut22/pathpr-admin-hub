
import React, { useState } from 'react';
import { news as mockNews } from '@/data/mockData';
import { News, NewsCategory } from '@/types';
import DataTable from '@/components/ui/DataTable';
import { Button } from '@/components/ui/button';
import { Plus, PenLine, Eye, EyeOff } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { format, parseISO } from 'date-fns';

const categories: { value: NewsCategory; label: string }[] = [
  { value: 'federal', label: 'Federal' },
  { value: 'provincial', label: 'Provincial' },
  { value: 'policy', label: 'Policy' },
  { value: 'education', label: 'Education' },
  { value: 'general', label: 'General' },
];

const LatestNews: React.FC = () => {
  const [newsItems, setNewsItems] = useState<News[]>(mockNews);
  const [formOpen, setFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [displayFilter, setDisplayFilter] = useState<'all' | 'displayed' | 'hidden'>('all');
  
  const [formData, setFormData] = useState<News>({
    id: '',
    title: '',
    summary: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    imageUrl: '',
    source: '',
    category: 'general',
    isDisplayed: true,
  });

  // Filter news items based on selected filters
  const filteredNews = newsItems.filter((item) => {
    // Filter by category
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    
    // Filter by display status
    if (displayFilter === 'displayed' && !item.isDisplayed) {
      return false;
    }
    
    if (displayFilter === 'hidden' && item.isDisplayed) {
      return false;
    }
    
    return true;
  });
  
  // Sort the filtered news items
  const sortedNews = [...filteredNews].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    }
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckboxChange = (checked: boolean) => {
    setFormData({
      ...formData,
      isDisplayed: checked,
    });
  };

  const handleEdit = (news: News) => {
    setFormData(news);
    setIsEditing(true);
    setFormOpen(true);
  };

  const handleToggleDisplay = (news: News) => {
    const updatedNews = newsItems.map((item) =>
      item.id === news.id ? { ...item, isDisplayed: !item.isDisplayed } : item
    );
    
    setNewsItems(updatedNews);
    toast.success(`News ${news.isDisplayed ? 'hidden' : 'displayed'} successfully`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditing) {
      // Update existing news
      const updatedNews = newsItems.map((item) =>
        item.id === formData.id ? formData : item
      );
      setNewsItems(updatedNews);
      toast.success('News updated successfully');
    } else {
      // Create new news
      const newNews: News = {
        ...formData,
        id: `${newsItems.length + 1}`,
      };
      setNewsItems([newNews, ...newsItems]);
      toast.success('News added successfully');
    }
    
    // Reset form and close dialog
    setFormData({
      id: '',
      title: '',
      summary: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      imageUrl: '',
      source: '',
      category: 'general',
      isDisplayed: true,
    });
    
    setIsEditing(false);
    setFormOpen(false);
  };

  const columns = [
    {
      key: 'title',
      header: 'Title',
      cell: (news: News) => (
        <div className="max-w-md">
          <div className="font-medium line-clamp-1">{news.title}</div>
          <div className="text-sm text-gray-500 line-clamp-1">{news.summary}</div>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      cell: (news: News) => format(parseISO(news.date), 'MMM d, yyyy'),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (news: News) => (
        <span className="capitalize">{news.category}</span>
      ),
    },
    {
      key: 'source',
      header: 'Source',
      cell: (news: News) => news.source,
    },
    {
      key: 'status',
      header: 'Status',
      cell: (news: News) => (
        <span className={`px-2 py-1 text-xs rounded ${news.isDisplayed ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
          {news.isDisplayed ? 'Displayed' : 'Hidden'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      cell: (news: News) => (
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(news)}
            className="h-8 w-8 p-0"
          >
            <PenLine size={16} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleToggleDisplay(news)}
            className="h-8 w-8 p-0"
          >
            {news.isDisplayed ? <EyeOff size={16} /> : <Eye size={16} />}
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Latest News</h1>
        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary">
              <Plus size={16} className="mr-1" />
              Add News
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[650px]">
            <DialogHeader>
              <DialogTitle>{isEditing ? 'Edit News' : 'Add News'}</DialogTitle>
              <DialogDescription>
                {isEditing
                  ? 'Edit the news details below.'
                  : 'Enter the details of the new news item.'}
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="summary">Summary</Label>
                <Textarea
                  id="summary"
                  name="summary"
                  value={formData.summary}
                  onChange={handleInputChange}
                  required
                  className="resize-none"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="content">Content URL or Full Content</Label>
                <Textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  className="resize-none"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleSelectChange('category', value)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL</Label>
                  <Input
                    id="imageUrl"
                    name="imageUrl"
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="source">Source</Label>
                  <Input
                    id="source"
                    name="source"
                    value={formData.source}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isDisplayed"
                  checked={formData.isDisplayed}
                  onCheckedChange={handleCheckboxChange}
                />
                <Label htmlFor="isDisplayed">Display on website</Label>
              </div>
              
              <DialogFooter>
                <Button type="submit" className="bg-primary">
                  {isEditing ? 'Update News' : 'Add News'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <div className="flex flex-wrap gap-4 mb-6">
          <div>
            <Label htmlFor="category-filter" className="mb-2 block">Category</Label>
            <Select
              value={selectedCategory}
              onValueChange={(value) => setSelectedCategory(value as NewsCategory | 'all')}
            >
              <SelectTrigger className="w-[180px]" id="category-filter">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="sort-order" className="mb-2 block">Sort By</Label>
            <Select
              value={sortOrder}
              onValueChange={(value) => setSortOrder(value as 'newest' | 'oldest')}
            >
              <SelectTrigger className="w-[180px]" id="sort-order">
                <SelectValue placeholder="Sort order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <Label htmlFor="display-filter" className="mb-2 block">Status</Label>
            <Select
              value={displayFilter}
              onValueChange={(value) => setDisplayFilter(value as 'all' | 'displayed' | 'hidden')}
            >
              <SelectTrigger className="w-[180px]" id="display-filter">
                <SelectValue placeholder="Display status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="displayed">Displayed</SelectItem>
                <SelectItem value="hidden">Hidden</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <DataTable data={sortedNews} columns={columns} />
      </div>
    </div>
  );
};

export default LatestNews;
