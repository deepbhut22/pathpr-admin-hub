import React, { useEffect, useState } from 'react';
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
import api from '@/utils/axios';
import LoadingSpinner from '@/components/ui/LoadinSpinner';

const categories: { value: NewsCategory; label: string }[] = [
  { value: 'Immigration', label: 'Immigration' },
  { value: 'Policy', label: 'Policy' },
  { value: 'Legal', label: 'Legal' },
  { value: 'General', label: 'General' },
  { value: 'Other', label: 'Other' },
];

const emptyForm: News = {
  id: '',
  title: '',
  summary: '',
  content: '',
  date: new Date().toISOString().split('T')[0],
  imageUrl: '',
  source: '',
  category: 'General',
  isDisplayed: true,
};

function mapBackendNews(item: any): News {
  const rawDate = item.date ? String(item.date) : new Date().toISOString();
  return {
    id: String(item._id || item.id || ''),
    title: item.title || '',
    summary: item.description || item.summary || '',
    content: item.readMoreLink || item.content || '',
    date: rawDate.slice(0, 10),
    imageUrl: item.imageUrl || '',
    source: item.source || '',
    category: (item.type || item.category || 'General') as NewsCategory,
    isDisplayed: item.isDisplayed !== false,
  };
}

function toBackendPayload(formData: News) {
  return {
    title: formData.title,
    description: formData.summary,
    date: formData.date,
    type: formData.category,
    readMoreLink: formData.content,
    imageUrl: formData.imageUrl,
    source: formData.source,
    isDisplayed: formData.isDisplayed,
  };
}

const LatestNews: React.FC = () => {
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [displayFilter, setDisplayFilter] = useState<'all' | 'displayed' | 'hidden'>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<News>(emptyForm);

  const loadNews = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/admin/news');
      const records = Array.isArray(response.data) ? response.data : [];
      setNewsItems(records.map(mapBackendNews));
    } catch (error) {
      console.error(error);
      toast.error('Could not load news from the backend.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  const filteredNews = newsItems.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) {
      return false;
    }
    if (displayFilter === 'displayed' && !item.isDisplayed) {
      return false;
    }
    if (displayFilter === 'hidden' && item.isDisplayed) {
      return false;
    }
    return true;
  });

  const sortedNews = [...filteredNews].sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    return new Date(a.date).getTime() - new Date(b.date).getTime();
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

  const handleToggleDisplay = async (news: News) => {
    try {
      await api.put(`/admin/news/${news.id}`, {
        ...toBackendPayload(news),
        isDisplayed: !news.isDisplayed,
      });
      toast.success(`News ${news.isDisplayed ? 'hidden' : 'displayed'} successfully`);
      await loadNews();
    } catch (error) {
      console.error(error);
      toast.error('Could not update news visibility.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      if (isEditing) {
        await api.put(`/admin/news/${formData.id}`, toBackendPayload(formData));
        toast.success('News updated successfully');
      } else {
        await api.post('/admin/news', toBackendPayload(formData));
        toast.success('News published to the website');
      }
      setFormData(emptyForm);
      setIsEditing(false);
      setFormOpen(false);
      await loadNews();
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || 'Could not save news.');
    } finally {
      setIsSaving(false);
    }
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

  if (isLoading) {
    return (
      <div className='flex justify-center items-center h-screen'>
        <LoadingSpinner size='large' message='Loading news' />
      </div>
    );
  }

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
                  : 'Published items appear on pathpr.ca/news after they are saved.'}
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
                <Label htmlFor="content">Read more URL</Label>
                <Input
                  id="content"
                  name="content"
                  type="url"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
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
                <Button type="submit" className="bg-primary" disabled={isSaving}>
                  {isSaving ? 'Saving…' : isEditing ? 'Update News' : 'Add News'}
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
