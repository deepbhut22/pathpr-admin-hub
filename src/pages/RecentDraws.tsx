
import React, { useState } from 'react';
import { recentDraws as mockDraws } from '@/data/mockData';
import { RecentDraw, DrawType } from '@/types';
import { Card } from '@/components/ui/card';
import DataTable from '@/components/ui/DataTable';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { format, parseISO } from 'date-fns';

const RecentDraws: React.FC = () => {
  const [recentDraws, setRecentDraws] = useState<RecentDraw[]>(mockDraws);
  const [formOpen, setFormOpen] = useState(false);
  const [formData, setFormData] = useState<Partial<RecentDraw>>({
    number: 0,
    date: new Date().toISOString().split('T')[0],
    type: '',
    invitations: 0,
    crsCutOff: 0,
    drawType: DrawType.EXPRESS_ENTRY,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'number' || name === 'invitations' || name === 'crsCutOff' 
        ? parseInt(value) 
        : value,
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create new draw
    const newDraw: RecentDraw = {
      id: `${recentDraws.length + 1}`,
      number: formData.number || 0,
      date: formData.date || new Date().toISOString().split('T')[0],
      type: formData.type || '',
      invitations: formData.invitations || 0,
      crsCutOff: formData.crsCutOff || 0,
      drawType: formData.drawType || DrawType.EXPRESS_ENTRY,
    };
    
    // Add to start of array and update state
    setRecentDraws([newDraw, ...recentDraws]);
    
    // Reset form and close dialog
    setFormData({
      number: 0,
      date: new Date().toISOString().split('T')[0],
      type: '',
      invitations: 0,
      crsCutOff: 0,
      drawType: DrawType.EXPRESS_ENTRY,
    });
    
    setFormOpen(false);
    toast.success('Draw added successfully');
  };

  const columns = [
    {
      key: 'number',
      header: 'Number',
      cell: (draw: RecentDraw) => draw.number,
    },
    {
      key: 'date',
      header: 'Date',
      cell: (draw: RecentDraw) => format(parseISO(draw.date), 'MMM d, yyyy'),
    },
    {
      key: 'type',
      header: 'Type',
      cell: (draw: RecentDraw) => draw.type,
    },
    {
      key: 'invitations',
      header: 'Invitations',
      cell: (draw: RecentDraw) => draw.invitations,
    },
    {
      key: 'crsCutOff',
      header: 'CRS Cut Off',
      cell: (draw: RecentDraw) => draw.crsCutOff,
    },
    {
      key: 'drawType',
      header: 'Draw Type',
      cell: (draw: RecentDraw) => (
        <span className={`px-2 py-1 text-xs rounded ${draw.drawType === DrawType.EXPRESS_ENTRY ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
          {draw.drawType}
        </span>
      ),
    },
  ];

  // Display only the first 3 draws for the recent section
  const recentThreeDraws = recentDraws.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Recent Draws</h1>
        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary">
              <Plus size={16} className="mr-1" />
              Add New Draw
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[525px]">
            <DialogHeader>
              <DialogTitle>Add New Immigration Draw</DialogTitle>
              <DialogDescription>
                Enter the details of the new immigration draw.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="number">Draw Number</Label>
                  <Input
                    id="number"
                    name="number"
                    type="number"
                    value={formData.number}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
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
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="type">Draw Type</Label>
                  <Input
                    id="type"
                    name="type"
                    placeholder="e.g., CEC, FSW, PNP"
                    value={formData.type}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="drawType">Program</Label>
                  <Select 
                    value={formData.drawType} 
                    onValueChange={(value) => handleSelectChange('drawType', value)}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select program" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={DrawType.EXPRESS_ENTRY}>Express Entry</SelectItem>
                      <SelectItem value={DrawType.PROVINCIAL}>Provincial</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="invitations">Invitations</Label>
                  <Input
                    id="invitations"
                    name="invitations"
                    type="number"
                    value={formData.invitations}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="crsCutOff">CRS Cut Off</Label>
                  <Input
                    id="crsCutOff"
                    name="crsCutOff"
                    type="number"
                    value={formData.crsCutOff}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button type="submit" className="bg-primary">
                  Add Draw
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h2 className="text-xl font-semibold mb-4">Latest Draw Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recentThreeDraws.map((draw) => (
            <Card key={draw.id} className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium text-sm text-gray-500">Draw #{draw.number}</span>
                <span className={`px-2 py-1 text-xs rounded ${draw.drawType === DrawType.EXPRESS_ENTRY ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}`}>
                  {draw.drawType}
                </span>
              </div>
              <div className="mb-4">
                <h3 className="font-semibold">{draw.type}</h3>
                <p className="text-sm text-gray-500">{format(parseISO(draw.date), 'MMMM d, yyyy')}</p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>
                  <p className="text-gray-500">Invitations</p>
                  <p className="font-semibold">{draw.invitations}</p>
                </div>
                <div>
                  <p className="text-gray-500">CRS Cut Off</p>
                  <p className="font-semibold">{draw.crsCutOff}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">All Draws</h2>
        <DataTable data={recentDraws} columns={columns} />
      </div>
    </div>
  );
};

export default RecentDraws;
