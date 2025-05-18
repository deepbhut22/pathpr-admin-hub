import React, { useState, useEffect } from 'react';
import { consultants as mockConsultants, analyticsData } from '@/data/mockData';
import { Consultant, ConsultationFee } from '@/types';
import DataTable from '@/components/ui/DataTable';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PenLine, Plus, Star, BarChart, X } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import ConsultantsAnalytics from './ConsultantsAnalytics';
import api from '@/utils/axios';
const Consultants = () => {
  const [consultants, setConsultants] = useState<Consultant[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTab, setCurrentTab] = useState('list');

  // Filters
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedProvince, setSelectedProvince] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Form state
  const [formData, setFormData] = useState<Partial<Consultant>>({
    category: 'Consultant',
    businessName: '',
    logoUrl: '',
    fullName: '',
    shortBio: '',
    about: '',
    officeAddress: '',
    city: '',
    serviceAreas: [],
    membershipNumber: '',
    licenseStatus: 'Active',
    licenseExpiry: '',
    phoneNumber: '',
    emailAddress: '',
    websiteUrl: '',
    contactPersonName: '',
    contactPersonPhone: '',
    contactPersonEmail: '',
    deliveryEmail: '',
    languagesSpoken: [],
    starRating: 0,
    totalNumberOfReviews: 0,
    testimonials: [],
    areasOfExpertise: [],
    consultationFees: [],
    serviceStartsFrom: 0,
    isFeatured: false,
    level: 1,
  });

  // New consultation fee form state
  const [newFee, setNewFee] = useState({
    serviceName: '',
    cost: 0,
    duration: '',
  });

  // Extract unique cities and categories for filters
  const cities = Array.from(
    new Set(consultants.map((consultant) => consultant.city))
  ).sort();

  const provinces = Array.from(
    new Set(consultants.flatMap((consultant) => consultant.serviceAreas))
  ).sort();

  const categories = Array.from(
    new Set(consultants.map((consultant) => consultant.category))
  ).sort();

  // Filter consultants based on selected filters
  const filteredConsultants = consultants.filter((consultant) => {
    if (selectedCity !== 'all' && consultant.city !== selectedCity) {
      return false;
    }

    if (
      selectedProvince !== 'all' &&
      !consultant.serviceAreas.includes(selectedProvince)
    ) {
      return false;
    }

    if (
      selectedCategory !== 'all' &&
      consultant.category !== selectedCategory
    ) {
      return false;
    }

    return true;
  });

  const handleEdit = (consultant: Consultant) => {
    setFormData(consultant);
    setIsEditing(true);
    setFormOpen(true);
  };

  const handleInputChange = (
    e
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

  const handleArrayInputChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value.split(',').map((item) => item.trim()),
    });
  };

  const handleCheckboxChange = (name: string) => {
    setFormData({
      ...formData,
      [name]: !formData[name],
    });
  };

  const handleLevelChange = (value: string) => {
    setFormData({
      ...formData,
      level: parseInt(value) as 1 | 2 | 3,
    });
  };

  // Handle consultation fee input changes
  const handleFeeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewFee({
      ...newFee,
      [name]: name === 'cost' ? parseFloat(value) : value,
    });
  };

  // Add a new consultation fee
  const addConsultationFee = () => {
    if (!newFee.serviceName || !newFee.duration || newFee.cost <= 0) {
      toast.error('Please fill in all consultation fee fields');
      return;
    }

    setFormData({
      ...formData,
      consultationFees: [...formData.consultationFees, { ...newFee }],
    });

    // Reset the new fee form
    setNewFee({
      serviceName: '',
      cost: 0,
      duration: '',
    });
  };



  // Remove a consultation fee
  const removeConsultationFee = (index: number) => {
    const updatedFees = [...formData.consultationFees];
    updatedFees.splice(index, 1);

    setFormData({
      ...formData,
      consultationFees: updatedFees,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isEditing && formData._id) {
      // Update existing consultant
      const updatedConsultants = consultants.map((consultant) =>
        consultant._id === formData._id ? formData : consultant
      );
      formData.isFeatured = formData.isFeatured ? true : false;
      formData.level = formData.level as 1 | 2 | 3 || 1;
      const res = await api.put('/admin/consultant', formData);
      console.log(res);
      setConsultants(updatedConsultants as Consultant[]);
      toast.success('Consultant updated successfully');
    } else {
      // Create new consultant
      const newConsultant = {
        ...formData,
        // id: `${consultants.length + 1}`,
        testimonials: formData.testimonials || [],
        isFeatured: formData.isFeatured ? true : false,
        level: formData.level as 1 | 2 | 3 || 1,
        consultationFees: formData.consultationFees || [],
        starRating: formData.starRating || 0,
        totalNumberOfReviews: formData.totalNumberOfReviews || 0,
      };

      console.log(newConsultant);
      const res = await api.post('/admin/consultant', newConsultant);
      console.log(res);
      setConsultants([...consultants, newConsultant as Consultant]);
      toast.success('Consultant added successfully');
    }

    // Reset form and close dialog
    setFormData({
      category: 'Consultant',
      businessName: '',
      logoUrl: '',
      fullName: '',
      shortBio: '',
      about: '',
      officeAddress: '',
      city: '',
      serviceAreas: [],
      membershipNumber: '',
      licenseStatus: 'Active',
      licenseExpiry: '',
      phoneNumber: '',
      emailAddress: '',
      websiteUrl: '',
      contactPersonName: '',
      contactPersonPhone: '',
      contactPersonEmail: '',
      deliveryEmail: '',
      languagesSpoken: [],
      starRating: 0,
      totalNumberOfReviews: 0,
      testimonials: [],
      areasOfExpertise: [],
      consultationFees: [],
      serviceStartsFrom: 0,
      isFeatured: false,
      level: 1,
    });

    setIsEditing(false);
    setFormOpen(false);
  };

  const emptyConsultant: Partial<Consultant> = {
    category: 'Consultant',
    businessName: '',
    logoUrl: '',
    fullName: '',
    shortBio: '',
    about: '',
    officeAddress: '',
    city: '',
    serviceAreas: [],
    membershipNumber: '',
    licenseStatus: 'Active',
    licenseExpiry: '',
    phoneNumber: '',
    emailAddress: '',
    websiteUrl: '',
    contactPersonName: '',
    contactPersonPhone: '',
    contactPersonEmail: '',
    deliveryEmail: '',
    languagesSpoken: [],
    starRating: 0,
    totalNumberOfReviews: 0,
    testimonials: [],
    areasOfExpertise: [],
    consultationFees: [],
    serviceStartsFrom: 0,
    isFeatured: false,
    level: 1,
  };


  // When province filter changes, reset city if it's not in the selected province
  const handleProvinceChange = (value) => {
    setSelectedProvince(value);

    if (value !== 'all') {
      // Find consultants that serve the selected province
      const consultantsInProvince = consultants.filter((c) =>
        c.serviceAreas.includes(value)
      );

      // If the currently selected city isn't in the consultants that serve this province, reset it
      if (
        selectedCity !== 'all' &&
        !consultantsInProvince.some((c) => c.city === selectedCity)
      ) {
        setSelectedCity('all');
      }
    }
  };

  const columns = [
    {
      key: 'business',
      header: 'Business',
      cell: (consultant: Consultant) => (
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-100">
            <img
              src={consultant.logoUrl}
              alt={consultant.businessName}
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <div className="font-medium">{consultant.businessName}</div>
            <div className="text-sm text-gray-500">{consultant.fullName}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Location',
      cell: (consultant) => (
        <div>
          <div>{consultant.city}</div>
          <div className="text-sm text-gray-500 truncate max-w-xs">
            {consultant.serviceAreas.join(', ')}
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      cell: (consultant: Consultant) => consultant.category,
    },
    {
      key: 'rating',
      header: 'Rating',
      cell: (consultant: Consultant) => (
        <div className="flex items-center">
          <Star size={16} className="text-yellow-400 mr-1 fill-yellow-400" />
          <span>{consultant.starRating}</span>
          <span className="text-sm text-gray-500 ml-1">
            ({consultant.totalNumberOfReviews})
          </span>
        </div>
      ),
    },
    {
      key: 'fees',
      header: 'Services',
      cell: (consultant) => (
        <div className="flex flex-col">
          <div className="font-medium">From ${consultant.serviceStartsFrom}</div>
          <div className="text-sm text-gray-500">
            {consultant.consultationFees.length} service options
          </div>
        </div>
      ),
    },
    {
      key: 'expertise',
      header: 'Expertise',
      cell: (consultant: Consultant) => (
        <div className="flex flex-wrap gap-1">
          {consultant.areasOfExpertise.slice(0, 2).map((area, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {area}
            </Badge>
          ))}
          {consultant.areasOfExpertise.length > 2 && (
            <Badge variant="outline" className="text-xs">
              +{consultant.areasOfExpertise.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      cell: (consultant: Consultant) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleEdit(consultant)}
        >
          <PenLine size={16} className="mr-1" />
          Edit
        </Button>
      ),
    },
  ];


  useEffect(() => {
    const fetchConsultants = async () => {
      const res = await api.get('/admin/consultant');
      setConsultants(res.data);
      console.log(consultants);
    };
    fetchConsultants();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Consultants</h1>
        <div className="flex space-x-4">
          <Button
            variant={currentTab === 'analytics' ? 'default' : 'outline'}
            onClick={() => setCurrentTab('analytics')}
          >
            <BarChart size={16} className="mr-1" />
            Analytics
          </Button>
          <Button
            variant={currentTab === 'list' ? 'default' : 'outline'}
            onClick={() => setCurrentTab('list')}
          >
            Consultants List
          </Button>
          <Dialog
            open={formOpen}
            onOpenChange={(open) => {
              setFormOpen(open)
              if (!open) {
                setIsEditing(false)
              }
            }}
          >

            <DialogTrigger asChild>
              <Button
                onClick={() => {
                  setFormData(emptyConsultant);
                  setIsEditing(false);
                }}
                className="bg-primary">
                <Plus size={16} className="mr-1" />
                Add Consultant
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>
                  {isEditing ? 'Edit Consultant' : 'Add New Consultant'}
                </DialogTitle>
                <DialogDescription>
                  {isEditing
                    ? 'Edit the consultant details below.'
                    : 'Enter the details of the new consultant.'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        <SelectItem value="Consultant">Consultant</SelectItem>
                        <SelectItem value="Law Firm">Law Firm</SelectItem>
                        <SelectItem value="Agency">Agency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessName">Business Name</Label>
                    <Input
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="logoUrl">Logo URL</Label>
                  <Input
                    id="logoUrl"
                    name="logoUrl"
                    value={formData.logoUrl}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shortBio">Short Bio</Label>
                  <Textarea
                    id="shortBio"
                    name="shortBio"
                    value={formData.shortBio}
                    onChange={handleInputChange}
                    required
                    className="resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="about">About</Label>
                  <Textarea
                    id="about"
                    name="about"
                    value={formData.about}
                    onChange={handleInputChange}
                    required
                    className="resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="officeAddress">Office Address</Label>
                    <Input
                      id="officeAddress"
                      name="officeAddress"
                      value={formData.officeAddress}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceAreas">
                    Service Areas (comma separated)
                  </Label>
                  <Input
                    id="serviceAreas"
                    name="serviceAreas"
                    value={formData.serviceAreas?.join(', ')}
                    onChange={(e) => handleArrayInputChange('serviceAreas', e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="membershipNumber">Membership Number</Label>
                    <Input
                      id="membershipNumber"
                      name="membershipNumber"
                      value={formData.membershipNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseStatus">License Status</Label>
                    <Select
                      value={formData.licenseStatus}
                      onValueChange={(value) => handleSelectChange('licenseStatus', value)}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Suspended">Suspended</SelectItem>
                        <SelectItem value="Expired">Expired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="licenseExpiry">License Expiry</Label>
                    <Input
                      id="licenseExpiry"
                      name="licenseExpiry"
                      type="date"
                      value={formData.licenseExpiry}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number</Label>
                    <Input
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emailAddress">Email Address</Label>
                    <Input
                      id="emailAddress"
                      name="emailAddress"
                      type="email"
                      value={formData.emailAddress}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="websiteUrl">Website URL</Label>
                  <Input
                    id="websiteUrl"
                    name="websiteUrl"
                    value={formData.websiteUrl}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPersonName">Contact Person Name</Label>
                    <Input
                      id="contactPersonName"
                      name="contactPersonName"
                      value={formData.contactPersonName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPersonPhone">Contact Person Phone</Label>
                    <Input
                      id="contactPersonPhone"
                      name="contactPersonPhone"
                      value={formData.contactPersonPhone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPersonEmail">Contact Person Email</Label>
                    <Input
                      id="contactPersonEmail"
                      name="contactPersonEmail"
                      type="email"
                      value={formData.contactPersonEmail}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="deliveryEmail">Delivery Email</Label>
                    <Input
                      id="deliveryEmail"
                      name="deliveryEmail"
                      type="email"
                      value={formData.deliveryEmail}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="languagesSpoken">
                    Languages Spoken (comma separated)
                  </Label>
                  <Input
                    id="languagesSpoken"
                    name="languagesSpoken"
                    value={formData.languagesSpoken?.join(', ')}
                    onChange={(e) => handleArrayInputChange('languagesSpoken', e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="starRating">Star Rating (0-5)</Label>
                    <Input
                      id="starRating"
                      name="starRating"
                      type="number"
                      min="0"
                      max="5"
                      step="0.1"
                      value={formData.starRating}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalNumberOfReviews">Total Number of Reviews</Label>
                    <Input
                      id="totalNumberOfReviews"
                      name="totalNumberOfReviews"
                      type="number"
                      min="0"
                      value={formData.totalNumberOfReviews}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="areasOfExpertise">
                    Areas of Expertise (comma separated)
                  </Label>
                  <Input
                    id="areasOfExpertise"
                    name="areasOfExpertise"
                    value={formData.areasOfExpertise?.join(', ')}
                    onChange={(e) => handleArrayInputChange('areasOfExpertise', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="testimonials">
                    Testimonials (comma separated)
                  </Label>
                  <Textarea
                    id="testimonials"
                    name="testimonials"
                    value={formData.testimonials?.join(', ')}
                    onChange={(e) => handleArrayInputChange('testimonials', e.target.value)}
                    className="resize-none"
                  />
                </div>

                {/* Consultation Fees Section */}
                <div className="space-y-4 border rounded-lg p-4">
                  <h3 className="text-lg font-medium">Consultation Fees</h3>

                  {/* Display current consultation fees */}
                  {formData.consultationFees.length > 0 && (
                    <div className="space-y-2 mb-4">
                      <Label>Current Consultation Fees</Label>
                      <div className="space-y-2">
                        {formData.consultationFees.map((fee, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <div>
                              <span className="font-medium">{fee.serviceName}</span>
                              <span className="text-sm text-gray-500 ml-2">
                                ${fee.cost} - {fee.duration}
                              </span>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              onClick={() => removeConsultationFee(index)}
                            >
                              <X size={16} className="text-gray-500" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add new consultation fee */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="serviceName">Service Name</Label>
                      <Input
                        id="serviceName"
                        name="serviceName"
                        value={newFee.serviceName}
                        onChange={handleFeeInputChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="cost">Cost ($)</Label>
                      <Input
                        id="cost"
                        name="cost"
                        type="number"
                        min="0"
                        step="0.01"
                        value={newFee.cost}
                        onChange={handleFeeInputChange}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration</Label>
                      <Input
                        id="duration"
                        name="duration"
                        placeholder="e.g. 1 hour"
                        value={newFee.duration}
                        onChange={handleFeeInputChange}
                      />
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={addConsultationFee}
                    className="mt-2"
                  >
                    <Plus size={16} className="mr-1" />
                    Add Fee
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="serviceStartsFrom">Service Starts From ($)</Label>
                    <Input
                      id="serviceStartsFrom"
                      name="serviceStartsFrom"
                      type="number"
                      min="0"
                      step="0.01"
                      value={formData.serviceStartsFrom}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="level">Consultant Level</Label>
                    <Select
                      value={formData.level?.toString()}
                      onValueChange={handleLevelChange}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Level 1</SelectItem>
                        <SelectItem value="2">Level 2</SelectItem>
                        <SelectItem value="3">Level 3</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={formData.isFeatured}
                    onChange={() => handleCheckboxChange('isFeatured')}
                    className="h-4 w-4"
                  />
                  <Label htmlFor="isFeatured">Featured Consultant</Label>
                </div>

                <DialogFooter>
                  <Button type="submit" className="bg-primary">
                    {isEditing ? 'Update Consultant' : 'Add Consultant'}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {currentTab === 'list' ? (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex flex-wrap gap-4 mb-6">
              <div>
                <Label htmlFor="province-filter" className="mb-2 block">
                  Province
                </Label>
                <Select
                  value={selectedProvince}
                  onValueChange={handleProvinceChange}
                >
                  <SelectTrigger className="w-[180px]" id="province-filter">
                    <SelectValue placeholder="Province" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Provinces</SelectItem>
                    {provinces.map((province) => (
                      <SelectItem key={province} value={province}>
                        {province}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="city-filter" className="mb-2 block">
                  City
                </Label>
                <Select
                  value={selectedCity}
                  onValueChange={(value) => setSelectedCity(value)}
                >
                  <SelectTrigger className="w-[180px]" id="city-filter">
                    <SelectValue placeholder="City" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cities</SelectItem>
                    {cities
                      .filter((city) => {
                        if (selectedProvince === 'all') {
                          return true;
                        }

                        // Find consultants in this city
                        const consultantsInCity = consultants.filter((c) => c.city === city);

                        // Check if any of these consultants serve the selected province
                        return consultantsInCity.some((c) =>
                          c.serviceAreas.includes(selectedProvince)
                        );
                      })
                      .map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="category-filter" className="mb-2 block">
                  Category
                </Label>
                <Select
                  value={selectedCategory}
                  onValueChange={(value) => setSelectedCategory(value)}
                >
                  <SelectTrigger className="w-[180px]" id="category-filter">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DataTable data={filteredConsultants} columns={columns} />
          </Card>
        </div>
      ) : (
        <ConsultantsAnalytics />
      )}
    </div>
  );
}

export default Consultants;

// import React, { useState } from 'react';
// import { consultants as mockConsultants, analyticsData } from '@/data/mockData';
// import { Consultant } from '@/types';
// import DataTable from '@/components/ui/DataTable';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { PenLine, Plus, Star, BarChart } from 'lucide-react';
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from '@/components/ui/dialog';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import { Textarea } from '@/components/ui/textarea';
// import { Card } from '@/components/ui/card';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { toast } from 'sonner';
// import ConsultantsAnalytics from './ConsultantsAnalytics';

// const Consultants: React.FC = () => {
//   const [consultants, setConsultants] = useState<Consultant[]>(mockConsultants);
//   const [formOpen, setFormOpen] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);
//   const [currentTab, setCurrentTab] = useState<'list' | 'analytics'>('list');

//   // Filters
//   const [selectedCity, setSelectedCity] = useState<string | 'all'>('all');
//   const [selectedProvince, setSelectedProvince] = useState<string | 'all'>('all');
//   const [selectedCategory, setSelectedCategory] = useState<string | 'all'>('all');

//   // Form state
//   const [formData, setFormData] = useState<Partial<Consultant>>({
//     category: 'Consultant',
//     businessName: '',
//     logoUrl: '',
//     fullName: '',
//     shortBio: '',
//     about: '',
//     officeAddress: '',
//     city: '',
//     serviceAreas: [],
//     membershipNumber: '',
//     licenseStatus: 'Active',
//     licenseExpiry: '',
//     phoneNumber: '',
//     emailAddress: '',
//     websiteUrl: '',
//     contactPersonName: '',
//     contactPersonPhone: '',
//     contactPersonEmail: '',
//     deliveryEmail: '',
//     languagesSpoken: [],
//     starRating: 0,
//     totalNumberOfReviews: 0,
//     testimonials: [],
//     areasOfExpertise: [],
//     consultationFees: [],
//     serviceStartsFrom: 0,
//   });

//   // Extract unique cities and categories for filters
//   const cities = Array.from(
//     new Set(consultants.map((consultant) => consultant.city))
//   ).sort();

//   const provinces = Array.from(
//     new Set(consultants.flatMap((consultant) => consultant.serviceAreas))
//   ).sort();

//   const categories = Array.from(
//     new Set(consultants.map((consultant) => consultant.category))
//   ).sort();

//   // Filter consultants based on selected filters
//   const filteredConsultants = consultants.filter((consultant) => {
//     if (selectedCity !== 'all' && consultant.city !== selectedCity) {
//       return false;
//     }

//     if (
//       selectedProvince !== 'all' &&
//       !consultant.serviceAreas.includes(selectedProvince)
//     ) {
//       return false;
//     }

//     if (
//       selectedCategory !== 'all' &&
//       consultant.category !== selectedCategory
//     ) {
//       return false;
//     }

//     return true;
//   });

//   const handleEdit = (consultant: Consultant) => {
//     setFormData(consultant);
//     setIsEditing(true);
//     setFormOpen(true);
//   };

//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
//   ) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSelectChange = (name: string, value: string) => {
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleArrayInputChange = (name: string, value: string) => {
//     setFormData({
//       ...formData,
//       [name]: value.split(',').map((item) => item.trim()),
//     });
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (isEditing && formData.id) {
//       // Update existing consultant
//       const updatedConsultants = consultants.map((consultant) =>
//         consultant.id === formData.id ? formData as Consultant : consultant
//       );
//       setConsultants(updatedConsultants);
//       toast.success('Consultant updated successfully');
//     } else {
//       // Create new consultant
//       const newConsultant: Consultant = {
//         ...(formData as Consultant),
//         id: `${consultants.length + 1}`,
//         testimonials: formData.testimonials || [],
//         consultationFees: formData.consultationFees || [],
//         starRating: formData.starRating || 0,
//         totalNumberOfReviews: formData.totalNumberOfReviews || 0,
//       };
//       setConsultants([...consultants, newConsultant]);
//       toast.success('Consultant added successfully');
//     }

//     // Reset form and close dialog
//     setFormData({
//       category: 'Consultant',
//       businessName: '',
//       logoUrl: '',
//       fullName: '',
//       shortBio: '',
//       about: '',
//       officeAddress: '',
//       city: '',
//       serviceAreas: [],
//       membershipNumber: '',
//       licenseStatus: 'Active',
//       licenseExpiry: '',
//       phoneNumber: '',
//       emailAddress: '',
//       websiteUrl: '',
//       contactPersonName: '',
//       contactPersonPhone: '',
//       contactPersonEmail: '',
//       deliveryEmail: '',
//       languagesSpoken: [],
//       starRating: 0,
//       totalNumberOfReviews: 0,
//       testimonials: [],
//       areasOfExpertise: [],
//       consultationFees: [],
//       serviceStartsFrom: 0,
//     });

//     setIsEditing(false);
//     setFormOpen(false);
//   };

//   // When province filter changes, reset city if it's not in the selected province
//   const handleProvinceChange = (value: string) => {
//     setSelectedProvince(value);

//     if (value !== 'all') {
//       // Find consultants that serve the selected province
//       const consultantsInProvince = consultants.filter((c) =>
//         c.serviceAreas.includes(value)
//       );

//       // If the currently selected city isn't in the consultants that serve this province, reset it
//       if (
//         selectedCity !== 'all' &&
//         !consultantsInProvince.some((c) => c.city === selectedCity)
//       ) {
//         setSelectedCity('all');
//       }
//     }
//   };

//   const columns = [
//     {
//       key: 'business',
//       header: 'Business',
//       cell: (consultant: Consultant) => (
//         <div className="flex items-center space-x-3">
//           <div className="h-10 w-10 rounded-full overflow-hidden bg-gray-100">
//             <img
//               src={consultant.logoUrl}
//               alt={consultant.businessName}
//               className="h-full w-full object-cover"
//             />
//           </div>
//           <div>
//             <div className="font-medium">{consultant.businessName}</div>
//             <div className="text-sm text-gray-500">{consultant.fullName}</div>
//           </div>
//         </div>
//       ),
//     },
//     {
//       key: 'location',
//       header: 'Location',
//       cell: (consultant: Consultant) => (
//         <div>
//           <div>{consultant.city}</div>
//           <div className="text-sm text-gray-500 truncate max-w-[200px]">
//             {consultant.serviceAreas.join(', ')}
//           </div>
//         </div>
//       ),
//     },
//     {
//       key: 'category',
//       header: 'Category',
//       cell: (consultant: Consultant) => consultant.category,
//     },
//     {
//       key: 'rating',
//       header: 'Rating',
//       cell: (consultant: Consultant) => (
//         <div className="flex items-center">
//           <Star size={16} className="text-yellow-400 mr-1 fill-yellow-400" />
//           <span>{consultant.starRating}</span>
//           <span className="text-sm text-gray-500 ml-1">
//             ({consultant.totalNumberOfReviews})
//           </span>
//         </div>
//       ),
//     },
//     {
//       key: 'expertise',
//       header: 'Expertise',
//       cell: (consultant: Consultant) => (
//         <div className="flex flex-wrap gap-1">
//           {consultant.areasOfExpertise.slice(0, 2).map((area, index) => (
//             <Badge key={index} variant="outline" className="text-xs">
//               {area}
//             </Badge>
//           ))}
//           {consultant.areasOfExpertise.length > 2 && (
//             <Badge variant="outline" className="text-xs">
//               +{consultant.areasOfExpertise.length - 2}
//             </Badge>
//           )}
//         </div>
//       ),
//     },
//     {
//       key: 'actions',
//       header: 'Actions',
//       cell: (consultant: Consultant) => (
//         <Button
//           variant="outline"
//           size="sm"
//           onClick={() => handleEdit(consultant)}
//         >
//           <PenLine size={16} className="mr-1" />
//           Edit
//         </Button>
//       ),
//     },
//   ];

//   return (
//     <div className="space-y-8">
//       <div className="flex justify-between items-center">
//         <h1 className="text-3xl font-bold text-gray-900">Consultants</h1>
//         <div className="flex space-x-4">
//           <Button
//             variant={currentTab === 'analytics' ? 'default' : 'outline'}
//             onClick={() => setCurrentTab('analytics')}
//           >
//             <BarChart size={16} className="mr-1" />
//             Analytics
//           </Button>
//           <Button
//             variant={currentTab === 'list' ? 'default' : 'outline'}
//             onClick={() => setCurrentTab('list')}
//           >
//             Consultants List
//           </Button>
//           <Dialog open={formOpen} onOpenChange={setFormOpen}>
//             <DialogTrigger asChild>
//               <Button className="bg-primary">
//                 <Plus size={16} className="mr-1" />
//                 Add Consultant
//               </Button>
//             </DialogTrigger>
//             <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
//               <DialogHeader>
//                 <DialogTitle>
//                   {isEditing ? 'Edit Consultant' : 'Add New Consultant'}
//                 </DialogTitle>
//                 <DialogDescription>
//                   {isEditing
//                     ? 'Edit the consultant details below.'
//                     : 'Enter the details of the new consultant.'}
//                 </DialogDescription>
//               </DialogHeader>
//               <form onSubmit={handleSubmit} className="space-y-4 py-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="category">Category</Label>
//                     <Select
//                       value={formData.category}
//                       onValueChange={(value) => handleSelectChange('category', value)}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select category" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="Consultant">Consultant</SelectItem>
//                         <SelectItem value="Law Firm">Law Firm</SelectItem>
//                         <SelectItem value="Agency">Agency</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="businessName">Business Name</Label>
//                     <Input
//                       id="businessName"
//                       name="businessName"
//                       value={formData.businessName}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="logoUrl">Logo URL</Label>
//                   <Input
//                     id="logoUrl"
//                     name="logoUrl"
//                     value={formData.logoUrl}
//                     onChange={handleInputChange}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="fullName">Full Name</Label>
//                   <Input
//                     id="fullName"
//                     name="fullName"
//                     value={formData.fullName}
//                     onChange={handleInputChange}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="shortBio">Short Bio</Label>
//                   <Textarea
//                     id="shortBio"
//                     name="shortBio"
//                     value={formData.shortBio}
//                     onChange={handleInputChange}
//                     required
//                     className="resize-none"
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="about">About</Label>
//                   <Textarea
//                     id="about"
//                     name="about"
//                     value={formData.about}
//                     onChange={handleInputChange}
//                     required
//                     className="resize-none"
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="officeAddress">Office Address</Label>
//                     <Input
//                       id="officeAddress"
//                       name="officeAddress"
//                       value={formData.officeAddress}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="city">City</Label>
//                     <Input
//                       id="city"
//                       name="city"
//                       value={formData.city}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="serviceAreas">
//                     Service Areas (comma separated)
//                   </Label>
//                   <Input
//                     id="serviceAreas"
//                     name="serviceAreas"
//                     value={formData.serviceAreas?.join(', ')}
//                     onChange={(e) => handleArrayInputChange('serviceAreas', e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="membershipNumber">Membership Number</Label>
//                     <Input
//                       id="membershipNumber"
//                       name="membershipNumber"
//                       value={formData.membershipNumber}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="licenseStatus">License Status</Label>
//                     <Select
//                       value={formData.licenseStatus}
//                       onValueChange={(value) => handleSelectChange('licenseStatus', value)}
//                     >
//                       <SelectTrigger className="w-full">
//                         <SelectValue placeholder="Select status" />
//                       </SelectTrigger>
//                       <SelectContent>
//                         <SelectItem value="Active">Active</SelectItem>
//                         <SelectItem value="Pending">Pending</SelectItem>
//                         <SelectItem value="Suspended">Suspended</SelectItem>
//                         <SelectItem value="Expired">Expired</SelectItem>
//                       </SelectContent>
//                     </Select>
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="licenseExpiry">License Expiry</Label>
//                     <Input
//                       id="licenseExpiry"
//                       name="licenseExpiry"
//                       type="date"
//                       value={formData.licenseExpiry}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="phoneNumber">Phone Number</Label>
//                     <Input
//                       id="phoneNumber"
//                       name="phoneNumber"
//                       value={formData.phoneNumber}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="emailAddress">Email Address</Label>
//                     <Input
//                       id="emailAddress"
//                       name="emailAddress"
//                       type="email"
//                       value={formData.emailAddress}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="websiteUrl">Website URL</Label>
//                   <Input
//                     id="websiteUrl"
//                     name="websiteUrl"
//                     value={formData.websiteUrl}
//                     onChange={handleInputChange}
//                     required
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="contactPersonName">Contact Person Name</Label>
//                     <Input
//                       id="contactPersonName"
//                       name="contactPersonName"
//                       value={formData.contactPersonName}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="contactPersonPhone">Contact Person Phone</Label>
//                     <Input
//                       id="contactPersonPhone"
//                       name="contactPersonPhone"
//                       value={formData.contactPersonPhone}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="contactPersonEmail">Contact Person Email</Label>
//                     <Input
//                       id="contactPersonEmail"
//                       name="contactPersonEmail"
//                       type="email"
//                       value={formData.contactPersonEmail}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="deliveryEmail">Delivery Email</Label>
//                     <Input
//                       id="deliveryEmail"
//                       name="deliveryEmail"
//                       type="email"
//                       value={formData.deliveryEmail}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <Label htmlFor="languagesSpoken">
//                     Languages Spoken (comma separated)
//                   </Label>
//                   <Input
//                     id="languagesSpoken"
//                     name="languagesSpoken"
//                     value={formData.languagesSpoken?.join(', ')}
//                     onChange={(e) => handleArrayInputChange('languagesSpoken', e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="areasOfExpertise">
//                       Areas of Expertise (comma separated)
//                     </Label>
//                     <Input
//                       id="areasOfExpertise"
//                       name="areasOfExpertise"
//                       value={formData.areasOfExpertise?.join(', ')}
//                       onChange={(e) => handleArrayInputChange('areasOfExpertise', e.target.value)}
//                       required
//                     />
//                   </div>

//                   <div className="space-y-2">
//                     <Label htmlFor="serviceStartsFrom">Service Starts From ($)</Label>
//                     <Input
//                       id="serviceStartsFrom"
//                       name="serviceStartsFrom"
//                       type="number"
//                       min="0"
//                       value={formData.serviceStartsFrom}
//                       onChange={handleInputChange}
//                       required
//                     />
//                   </div>
//                 </div>

//                 <DialogFooter>
//                   <Button type="submit" className="bg-primary">
//                     {isEditing ? 'Update Consultant' : 'Add Consultant'}
//                   </Button>
//                 </DialogFooter>
//               </form>
//             </DialogContent>
//           </Dialog>
//         </div>
//       </div>

//       {currentTab === 'list' ? (
//         <div className="space-y-6">
//           <Card className="p-6">
//             <div className="flex flex-wrap gap-4 mb-6">
//               <div>
//                 <Label htmlFor="province-filter" className="mb-2 block">
//                   Province
//                 </Label>
//                 <Select
//                   value={selectedProvince}
//                   onValueChange={handleProvinceChange}
//                 >
//                   <SelectTrigger className="w-[180px]" id="province-filter">
//                     <SelectValue placeholder="Province" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Provinces</SelectItem>
//                     {provinces.map((province) => (
//                       <SelectItem key={province} value={province}>
//                         {province}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <Label htmlFor="city-filter" className="mb-2 block">
//                   City
//                 </Label>
//                 <Select
//                   value={selectedCity}
//                   onValueChange={(value) => setSelectedCity(value)}
//                 >
//                   <SelectTrigger className="w-[180px]" id="city-filter">
//                     <SelectValue placeholder="City" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Cities</SelectItem>
//                     {cities
//                       .filter((city) => {
//                         if (selectedProvince === 'all') {
//                           return true;
//                         }

//                         // Find consultants in this city
//                         const consultantsInCity = consultants.filter((c) => c.city === city);

//                         // Check if any of these consultants serve the selected province
//                         return consultantsInCity.some((c) =>
//                           c.serviceAreas.includes(selectedProvince)
//                         );
//                       })
//                       .map((city) => (
//                         <SelectItem key={city} value={city}>
//                           {city}
//                         </SelectItem>
//                       ))}
//                   </SelectContent>
//                 </Select>
//               </div>

//               <div>
//                 <Label htmlFor="category-filter" className="mb-2 block">
//                   Category
//                 </Label>
//                 <Select
//                   value={selectedCategory}
//                   onValueChange={(value) => setSelectedCategory(value)}
//                 >
//                   <SelectTrigger className="w-[180px]" id="category-filter">
//                     <SelectValue placeholder="Category" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="all">All Categories</SelectItem>
//                     {categories.map((category) => (
//                       <SelectItem key={category} value={category}>
//                         {category}
//                       </SelectItem>
//                     ))}
//                   </SelectContent>
//                 </Select>
//               </div>
//             </div>

//             <DataTable data={filteredConsultants} columns={columns} />
//           </Card>
//         </div>
//       ) : (
//         <ConsultantsAnalytics />
//       )}
//     </div>
//   );
// };

// export default Consultants;