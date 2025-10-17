import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  MessageSquare, 
  Phone, 
  Users, 
  Calendar,
  IndianRupee,
  TrendingUp,
  Target,
  Eye,
  Send,
  Edit,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  MoreVertical,
  Star,
  Gift,
  Percent,
  Clock,
  CheckCircle,
  AlertCircle,
  Activity,
  Smartphone,
  Speaker,
  Megaphone,
  MapPin,
  Store,
  Package,
  Tag,
  Heart,
  Zap,
  BarChart3,
  PieChart,
  LineChart,
  FileText,
  Image,
  Video,
  Mic,
  Building,
  Home,
  ShoppingCart,
  Truck,
  CreditCard,
  UserPlus,
  DollarSign,
  Play,
  Pause,
  StopCircle,
  Copy,
  Share2,
  DownloadCloud,
  UploadCloud,
  Settings,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  X,
  Save,
  RotateCcw,
  Bell,
  User,
  PhoneCall,
  Video as VideoIcon,
  Send as SendIcon,
  FileText as FileTextIcon,
  Image as ImageIcon,
  PieChart as PieChartIcon
} from 'lucide-react';

// Custom hook for localStorage persistence
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

// Initial empty state templates
const initialCampaignTemplates = [
  {
    id: 1,
    name: 'Festival Sale Template',
    category: 'Festival',
    description: 'Ready-to-use template for Indian festivals like Diwali, Holi, Dussehra',
    channels: ['WhatsApp', 'SMS', 'Local Radio'],
    estimatedBudget: '₹25,000 - ₹75,000',
    duration: '15-20 days',
    targetROI: '400-600%',
    offers: ['Up to 40% discount', 'Free gifts', 'Special bundles'],
    targetAudience: 'All customer segments',
    bestFor: 'Major Indian festivals'
  }
];

const initialMarketingChannels = [
  {
    name: 'WhatsApp Business',
    icon: 'MessageSquare',
    reach: 'High',
    cost: 'Low',
    engagement: 'Very High',
    roi: 'Excellent',
    description: 'Direct messaging with multimedia support',
    bestFor: 'Personal communication, offers, customer service',
    averageCost: '₹0.50 per message',
    features: ['Multimedia Support', 'Delivery Status', 'Group Broadcasting', 'Catalog Sharing'],
    setupTime: '1-2 days',
    audience: 'All age groups'
  },
  {
    name: 'SMS Marketing',
    icon: 'Smartphone',
    reach: 'Very High',
    cost: 'Very Low',
    engagement: 'Medium',
    roi: 'Good',
    description: 'Text message campaigns for wide reach',
    bestFor: 'Quick announcements, offers, alerts',
    averageCost: '₹0.15 per SMS',
    features: ['High Deliverability', 'Instant Delivery', 'No Internet Required'],
    setupTime: '1 day',
    audience: 'All mobile users'
  },
  {
    name: 'Local Radio Ads',
    icon: 'Speaker',
    reach: 'Medium',
    cost: 'Medium',
    engagement: 'Medium',
    roi: 'Moderate',
    description: 'Radio advertisements on local stations',
    bestFor: 'Local brand awareness, festival campaigns',
    averageCost: '₹5,000 - ₹20,000 per ad',
    features: ['Local Reach', 'Voice-based', 'Emotional Connect'],
    setupTime: '3-5 days',
    audience: 'Local community, drivers, households'
  }
];

const initialCustomerSegments = [
  {
    id: 1,
    name: 'VIP Customers',
    count: 0,
    description: 'Top spending customers with high loyalty',
    avgOrderValue: '₹2,500',
    frequency: 'Weekly',
    preferences: ['Premium products', 'Personal service', 'Early access']
  },
  {
    id: 2,
    name: 'New Customers',
    count: 0,
    description: 'Recently acquired customers',
    avgOrderValue: '₹800',
    frequency: 'First-time',
    preferences: ['Welcome offers', 'Introduction discounts', 'Basic products']
  },
  {
    id: 3,
    name: 'Regular Customers',
    count: 0,
    description: 'Consistent shoppers with moderate spending',
    avgOrderValue: '₹1,200',
    frequency: 'Monthly',
    preferences: ['Loyalty rewards', 'Seasonal offers', 'Quality products']
  }
];

const IndianRetailMarketingCampaigns = () => {
  const [activeTab, setActiveTab] = useLocalStorage('marketingActiveTab', 'campaigns');
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [filterChannel, setFilterChannel] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [bulkSelected, setBulkSelected] = useState([]);
  
  // New state for modals
  const [showImportModal, setShowImportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showChannelModal, setShowChannelModal] = useState(false);
  const [showSegmentModal, setShowSegmentModal] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [editingChannel, setEditingChannel] = useState(null);
  const [editingSegment, setEditingSegment] = useState(null);
  
  // Main data states with localStorage persistence
  const [campaigns, setCampaigns] = useLocalStorage('marketingCampaigns', []);
  const [campaignTemplates, setCampaignTemplates] = useLocalStorage('campaignTemplates', initialCampaignTemplates);
  const [marketingChannels, setMarketingChannels] = useLocalStorage('marketingChannels', initialMarketingChannels);
  const [customerSegments, setCustomerSegments] = useLocalStorage('customerSegments', initialCustomerSegments);

  // Form states
  const [newCampaign, setNewCampaign] = useState({
    name: '',
    type: 'Festival Campaign',
    channel: 'Multi-Channel',
    budget: '',
    startDate: '',
    endDate: '',
    targetAudience: 'All Customers',
    description: '',
    offers: [''],
    targetSegments: ['All Customers'],
    regions: ['All Locations'],
    languages: ['Hindi']
  });

  const [newMessage, setNewMessage] = useState({
    channel: 'WhatsApp',
    content: '',
    targetAudience: 'All Customers',
    scheduleDate: ''
  });

  const [newTemplate, setNewTemplate] = useState({
    name: '',
    category: 'Festival',
    description: '',
    channels: [],
    estimatedBudget: '',
    duration: '',
    targetROI: '',
    offers: [],
    targetAudience: '',
    bestFor: ''
  });

  const [newChannel, setNewChannel] = useState({
    name: '',
    icon: 'MessageSquare',
    reach: 'Medium',
    cost: 'Medium',
    engagement: 'Medium',
    roi: 'Good',
    description: '',
    bestFor: '',
    averageCost: '',
    features: [],
    setupTime: '',
    audience: ''
  });

  const [newSegment, setNewSegment] = useState({
    name: '',
    count: 0,
    description: '',
    avgOrderValue: '',
    frequency: '',
    preferences: []
  });

  // Import/Export Functions
  const exportData = () => {
    const data = {
      campaigns,
      campaignTemplates,
      marketingChannels,
      customerSegments,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `marketing-campaigns-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setShowExportModal(false);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        if (window.confirm('This will replace all existing data. Continue?')) {
          if (data.campaigns) setCampaigns(data.campaigns);
          if (data.campaignTemplates) setCampaignTemplates(data.campaignTemplates);
          if (data.marketingChannels) setMarketingChannels(data.marketingChannels);
          if (data.customerSegments) setCustomerSegments(data.customerSegments);
          
          setShowImportModal(false);
          alert('Data imported successfully!');
        }
      } catch (error) {
        alert('Error reading file. Please check the file format.');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
  };

  // CRUD Operations for Campaigns
  const createCampaign = (campaignData) => {
    const campaign = {
      id: Date.now(),
      ...campaignData,
      status: 'Draft',
      reach: 0,
      engagement: 0,
      conversions: 0,
      revenue: 0,
      roi: 0,
      spent: 0,
      channels: [],
      performance: {
        dailyReach: [0, 0, 0, 0, 0, 0, 0],
        dailyConversions: [0, 0, 0, 0, 0, 0, 0],
        channelPerformance: []
      },
      tasks: [],
      documents: [],
      createdBy: 'Current User',
      lastModified: new Date().toISOString().split('T')[0]
    };
    
    setCampaigns([...campaigns, campaign]);
    setShowCampaignModal(false);
    resetCampaignForm();
  };

  const updateCampaign = (campaignId, updatedData) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === campaignId 
        ? { ...campaign, ...updatedData, lastModified: new Date().toISOString().split('T')[0] }
        : campaign
    ));
    setEditingCampaign(null);
    setSelectedCampaign(prev => prev && prev.id === campaignId ? { ...prev, ...updatedData } : prev);
  };

  const deleteCampaign = (campaignId) => {
    setCampaigns(campaigns.filter(campaign => campaign.id !== campaignId));
    setSelectedCampaign(null);
    setEditingCampaign(null);
  };

  const duplicateCampaign = (campaign) => {
    const duplicatedCampaign = {
      ...campaign,
      id: Date.now(),
      name: `${campaign.name} (Copy)`,
      status: 'Draft',
      reach: 0,
      engagement: 0,
      conversions: 0,
      revenue: 0,
      roi: 0,
      spent: 0,
      lastModified: new Date().toISOString().split('T')[0]
    };
    setCampaigns([...campaigns, duplicatedCampaign]);
  };

  // CRUD for Templates
  const createTemplate = (templateData) => {
    const template = {
      id: Date.now(),
      ...templateData
    };
    setCampaignTemplates([...campaignTemplates, template]);
    setShowTemplateModal(false);
    setNewTemplate({
      name: '',
      category: 'Festival',
      description: '',
      channels: [],
      estimatedBudget: '',
      duration: '',
      targetROI: '',
      offers: [],
      targetAudience: '',
      bestFor: ''
    });
  };

  const updateTemplate = (templateId, updatedData) => {
    setCampaignTemplates(campaignTemplates.map(template => 
      template.id === templateId ? { ...template, ...updatedData } : template
    ));
    setEditingTemplate(null);
  };

  const deleteTemplate = (templateId) => {
    setCampaignTemplates(campaignTemplates.filter(template => template.id !== templateId));
  };

  // CRUD for Marketing Channels
  const createChannel = (channelData) => {
    const channel = {
      id: Date.now(),
      ...channelData
    };
    setMarketingChannels([...marketingChannels, channel]);
    setShowChannelModal(false);
    setNewChannel({
      name: '',
      icon: 'MessageSquare',
      reach: 'Medium',
      cost: 'Medium',
      engagement: 'Medium',
      roi: 'Good',
      description: '',
      bestFor: '',
      averageCost: '',
      features: [],
      setupTime: '',
      audience: ''
    });
  };

  const updateChannel = (channelId, updatedData) => {
    setMarketingChannels(marketingChannels.map(channel => 
      channel.id === channelId ? { ...channel, ...updatedData } : channel
    ));
    setEditingChannel(null);
  };

  const deleteChannel = (channelId) => {
    setMarketingChannels(marketingChannels.filter(channel => channel.id !== channelId));
  };

  // CRUD for Customer Segments
  const createSegment = (segmentData) => {
    const segment = {
      id: Date.now(),
      ...segmentData
    };
    setCustomerSegments([...customerSegments, segment]);
    setShowSegmentModal(false);
    setNewSegment({
      name: '',
      count: 0,
      description: '',
      avgOrderValue: '',
      frequency: '',
      preferences: []
    });
  };

  const updateSegment = (segmentId, updatedData) => {
    setCustomerSegments(customerSegments.map(segment => 
      segment.id === segmentId ? { ...segment, ...updatedData } : segment
    ));
    setEditingSegment(null);
  };

  const deleteSegment = (segmentId) => {
    setCustomerSegments(customerSegments.filter(segment => segment.id !== segmentId));
  };

  // Campaign Management Functions
  const startCampaign = (campaignId) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === campaignId 
        ? { ...campaign, status: 'Active' }
        : campaign
    ));
  };

  const pauseCampaign = (campaignId) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === campaignId 
        ? { ...campaign, status: 'Paused' }
        : campaign
    ));
  };

  const completeCampaign = (campaignId) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === campaignId 
        ? { ...campaign, status: 'Completed' }
        : campaign
    ));
  };

  const addChannelToCampaign = (campaignId, channelData) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.id === campaignId 
        ? { 
            ...campaign, 
            channels: [...campaign.channels, {
              ...channelData,
              reach: 0,
              engagement: 0,
              conversions: 0,
              cost: 0,
              status: 'Draft',
              messages: []
            }]
          }
        : campaign
    ));
  };

  const updateCampaignChannel = (campaignId, channelIndex, updatedData) => {
    setCampaigns(campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        const updatedChannels = [...campaign.channels];
        updatedChannels[channelIndex] = { ...updatedChannels[channelIndex], ...updatedData };
        return { ...campaign, channels: updatedChannels };
      }
      return campaign;
    }));
  };

  const addMessageToChannel = (campaignId, channelIndex, messageData) => {
    setCampaigns(campaigns.map(campaign => {
      if (campaign.id === campaignId) {
        const updatedChannels = [...campaign.channels];
        const channel = updatedChannels[channelIndex];
        
        const newMessage = {
          id: Date.now(),
          ...messageData,
          sent: 0,
          delivered: 0,
          opened: 0,
          clicked: 0,
          sentDate: new Date().toISOString().split('T')[0]
        };

        updatedChannels[channelIndex] = {
          ...channel,
          messages: [...(channel.messages || []), newMessage]
        };

        return { ...campaign, channels: updatedChannels };
      }
      return campaign;
    }));
  };

  // Utility Functions
  const resetCampaignForm = () => {
    setNewCampaign({
      name: '',
      type: 'Festival Campaign',
      channel: 'Multi-Channel',
      budget: '',
      startDate: '',
      endDate: '',
      targetAudience: 'All Customers',
      description: '',
      offers: [''],
      targetSegments: ['All Customers'],
      regions: ['All Locations'],
      languages: ['Hindi']
    });
  };

  const formatIndianCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800',
      'Scheduled': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-gray-100 text-gray-800',
      'Paused': 'bg-yellow-100 text-yellow-800',
      'Draft': 'bg-purple-100 text-purple-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getROIColor = (roi) => {
    if (roi >= 500) return 'text-green-600';
    if (roi >= 300) return 'text-blue-600';
    if (roi >= 200) return 'text-yellow-600';
    return 'text-red-600';
  };

  const calculateProgress = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const now = new Date();
    
    if (now < start) return 0;
    if (now > end) return 100;
    
    const total = end - start;
    const elapsed = now - start;
    return Math.round((elapsed / total) * 100);
  };

  // Bulk Operations
  const handleBulkSelect = (campaignId) => {
    setBulkSelected(prev =>
      prev.includes(campaignId)
        ? prev.filter(id => id !== campaignId)
        : [...prev, campaignId]
    );
  };

  const handleSelectAll = () => {
    if (bulkSelected.length === filteredCampaigns.length) {
      setBulkSelected([]);
    } else {
      setBulkSelected(filteredCampaigns.map(campaign => campaign.id));
    }
  };

  const bulkUpdateStatus = (newStatus) => {
    setCampaigns(campaigns.map(campaign => 
      bulkSelected.includes(campaign.id) ? { ...campaign, status: newStatus } : campaign
    ));
    setBulkSelected([]);
  };

  const bulkDeleteCampaigns = () => {
    setCampaigns(campaigns.filter(campaign => !bulkSelected.includes(campaign.id)));
    setBulkSelected([]);
  };

  // Filtering
  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.type?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || campaign.status === filterStatus;
    const matchesType = filterType === 'All' || campaign.type === filterType;
    const matchesChannel = filterChannel === 'All' || campaign.channel === filterChannel;

    return matchesSearch && matchesStatus && matchesType && matchesChannel;
  });

  // Statistics
  const totalBudget = campaigns.reduce((sum, campaign) => sum + (campaign.budget || 0), 0);
  const totalSpent = campaigns.reduce((sum, campaign) => sum + (campaign.spent || 0), 0);
  const totalRevenue = campaigns.reduce((sum, campaign) => sum + (campaign.revenue || 0), 0);
  const activeCampaigns = campaigns.filter(c => c.status === 'Active').length;
  const avgROI = campaigns.length > 0 ? 
    campaigns.reduce((sum, campaign) => sum + (campaign.roi || 0), 0) / campaigns.length : 0;

  // Import/Export Modals
  const ImportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Import Data</h3>
          <button onClick={() => setShowImportModal(false)} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-600">
            Upload a previously exported JSON file to restore your data.
          </p>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Select a JSON file to import</p>
            <input
              type="file"
              accept=".json"
              onChange={importData}
              className="hidden"
              id="import-file"
            />
            <label
              htmlFor="import-file"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
            >
              Choose File
            </label>
          </div>
        </div>
      </div>
    </div>
  );

  const ExportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Export Data</h3>
          <button onClick={() => setShowExportModal(false)} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-600">
            Download all your marketing campaign data as a JSON file for backup or transfer.
          </p>
          <button
            onClick={exportData}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="h-5 w-5" />
            <span>Export All Data</span>
          </button>
        </div>
      </div>
    </div>
  );

  // Template Form Modal
  const TemplateFormModal = ({ template, onSave, onClose }) => {
    const [formData, setFormData] = useState(template || {
      name: '',
      category: 'Festival',
      description: '',
      channels: [],
      estimatedBudget: '',
      duration: '',
      targetROI: '',
      offers: [],
      targetAudience: '',
      bestFor: ''
    });

    const channelOptions = ['WhatsApp', 'SMS', 'Email', 'Local Radio', 'Digital Ads', 'Social Media'];
    const categoryOptions = ['Festival', 'Seasonal', 'Launch', 'Retention', 'Promotional'];

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const toggleChannel = (channel) => {
      setFormData(prev => ({
        ...prev,
        channels: prev.channels.includes(channel)
          ? prev.channels.filter(c => c !== channel)
          : [...prev.channels, channel]
      }));
    };

    const addOffer = () => {
      setFormData(prev => ({
        ...prev,
        offers: [...prev.offers, '']
      }));
    };

    const updateOffer = (index, value) => {
      setFormData(prev => ({
        ...prev,
        offers: prev.offers.map((offer, i) => i === index ? value : offer)
      }));
    };

    const removeOffer = (index) => {
      setFormData(prev => ({
        ...prev,
        offers: prev.offers.filter((_, i) => i !== index)
      }));
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {template ? 'Edit Template' : 'Create New Template'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Template Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter template name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categoryOptions.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                  <input
                    type="text"
                    placeholder="e.g., All Customers, VIP Customers"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  placeholder="Describe the template purpose and strategy..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Recommended Channels</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {channelOptions.map(channel => (
                    <label key={channel} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.channels.includes(channel)}
                        onChange={() => toggleChannel(channel)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{channel}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Budget</label>
                  <input
                    type="text"
                    placeholder="e.g., ₹25,000 - ₹75,000"
                    value={formData.estimatedBudget}
                    onChange={(e) => setFormData({...formData, estimatedBudget: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                  <input
                    type="text"
                    placeholder="e.g., 15-20 days"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target ROI</label>
                  <input
                    type="text"
                    placeholder="e.g., 400-600%"
                    value={formData.targetROI}
                    onChange={(e) => setFormData({...formData, targetROI: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Sample Offers</label>
                  <button
                    type="button"
                    onClick={addOffer}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    + Add Offer
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.offers.map((offer, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Enter offer details"
                        value={offer}
                        onChange={(e) => updateOffer(index, e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => removeOffer(index)}
                        className="px-3 py-2 text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Best For</label>
                <input
                  type="text"
                  placeholder="e.g., Major Indian festivals, New store openings"
                  value={formData.bestFor}
                  onChange={(e) => setFormData({...formData, bestFor: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-6 border-t mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                {template ? 'Update Template' : 'Create Template'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Channel Form Modal
  const ChannelFormModal = ({ channel, onSave, onClose }) => {
    const [formData, setFormData] = useState(channel || {
      name: '',
      icon: 'MessageSquare',
      reach: 'Medium',
      cost: 'Medium',
      engagement: 'Medium',
      roi: 'Good',
      description: '',
      bestFor: '',
      averageCost: '',
      features: [],
      setupTime: '',
      audience: ''
    });

    const iconOptions = ['MessageSquare', 'Smartphone', 'Speaker', 'Mail', 'Megaphone', 'Users'];
    const levelOptions = ['Very Low', 'Low', 'Medium', 'High', 'Very High'];

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const addFeature = () => {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, '']
      }));
    };

    const updateFeature = (index, value) => {
      setFormData(prev => ({
        ...prev,
        features: prev.features.map((feature, i) => i === index ? value : feature)
      }));
    };

    const removeFeature = (index) => {
      setFormData(prev => ({
        ...prev,
        features: prev.features.filter((_, i) => i !== index)
      }));
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {channel ? 'Edit Channel' : 'Add New Channel'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Channel Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter channel name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Icon</label>
                  <select
                    value={formData.icon}
                    onChange={(e) => setFormData({...formData, icon: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {iconOptions.map(icon => (
                      <option key={icon} value={icon}>{icon}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reach</label>
                  <select
                    value={formData.reach}
                    onChange={(e) => setFormData({...formData, reach: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {levelOptions.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Cost</label>
                  <select
                    value={formData.cost}
                    onChange={(e) => setFormData({...formData, cost: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {levelOptions.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Engagement</label>
                  <select
                    value={formData.engagement}
                    onChange={(e) => setFormData({...formData, engagement: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {levelOptions.map(level => (
                      <option key={level} value={level}>{level}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ROI</label>
                  <select
                    value={formData.roi}
                    onChange={(e) => setFormData({...formData, roi: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Poor">Poor</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Good">Good</option>
                    <option value="Excellent">Excellent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  placeholder="Describe the channel and its benefits..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="2"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Best For</label>
                <input
                  type="text"
                  placeholder="e.g., Personal communication, offers, customer service"
                  value={formData.bestFor}
                  onChange={(e) => setFormData({...formData, bestFor: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Average Cost</label>
                  <input
                    type="text"
                    placeholder="e.g., ₹0.50 per message"
                    value={formData.averageCost}
                    onChange={(e) => setFormData({...formData, averageCost: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Setup Time</label>
                  <input
                    type="text"
                    placeholder="e.g., 1-2 days"
                    value={formData.setupTime}
                    onChange={(e) => setFormData({...formData, setupTime: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                <input
                  type="text"
                  placeholder="e.g., All age groups, Local community"
                  value={formData.audience}
                  onChange={(e) => setFormData({...formData, audience: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Key Features</label>
                  <button
                    type="button"
                    onClick={addFeature}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    + Add Feature
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.features.map((feature, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Enter feature"
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => removeFeature(index)}
                        className="px-3 py-2 text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-6 border-t mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                {channel ? 'Update Channel' : 'Add Channel'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Segment Form Modal
  const SegmentFormModal = ({ segment, onSave, onClose }) => {
    const [formData, setFormData] = useState(segment || {
      name: '',
      count: 0,
      description: '',
      avgOrderValue: '',
      frequency: '',
      preferences: []
    });

    const frequencyOptions = ['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly', 'First-time'];

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const addPreference = () => {
      setFormData(prev => ({
        ...prev,
        preferences: [...prev.preferences, '']
      }));
    };

    const updatePreference = (index, value) => {
      setFormData(prev => ({
        ...prev,
        preferences: prev.preferences.map((preference, i) => i === index ? value : preference)
      }));
    };

    const removePreference = (index) => {
      setFormData(prev => ({
        ...prev,
        preferences: prev.preferences.filter((_, i) => i !== index)
      }));
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {segment ? 'Edit Segment' : 'Create New Segment'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Segment Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter segment name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Customer Count</label>
                  <input
                    type="number"
                    placeholder="Enter number of customers"
                    value={formData.count}
                    onChange={(e) => setFormData({...formData, count: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  placeholder="Describe this customer segment..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="2"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Average Order Value</label>
                  <input
                    type="text"
                    placeholder="e.g., ₹2,500"
                    value={formData.avgOrderValue}
                    onChange={(e) => setFormData({...formData, avgOrderValue: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Frequency</label>
                  <select
                    value={formData.frequency}
                    onChange={(e) => setFormData({...formData, frequency: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {frequencyOptions.map(freq => (
                      <option key={freq} value={freq}>{freq}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Preferences</label>
                  <button
                    type="button"
                    onClick={addPreference}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    + Add Preference
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.preferences.map((preference, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Enter customer preference"
                        value={preference}
                        onChange={(e) => updatePreference(index, e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => removePreference(index)}
                        className="px-3 py-2 text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-6 border-t mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                {segment ? 'Update Segment' : 'Create Segment'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Enhanced Campaign Card Component
  const CampaignCard = ({ campaign }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-semibold text-gray-900">{campaign.name}</h3>
            <input
              type="checkbox"
              checked={bulkSelected.includes(campaign.id)}
              onChange={() => handleBulkSelect(campaign.id)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
          </div>
          <p className="text-sm text-gray-500">{campaign.type}</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
            {campaign.status}
          </span>
          <div className="relative">
            <button className="text-gray-400 hover:text-gray-600">
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Campaign Progress */}
      {campaign.status === 'Active' && campaign.startDate && campaign.endDate && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Campaign Progress</span>
            <span className="font-medium">{calculateProgress(campaign.startDate, campaign.endDate)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all"
              style={{width: `${calculateProgress(campaign.startDate, campaign.endDate)}%`}}
            ></div>
          </div>
        </div>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500">Budget</p>
          <p className="font-semibold text-gray-900">{formatIndianCurrency(campaign.budget)}</p>
          <p className="text-xs text-gray-500">Spent: {formatIndianCurrency(campaign.spent)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Revenue</p>
          <p className="font-semibold text-green-600">{formatIndianCurrency(campaign.revenue)}</p>
          <p className={`text-xs font-medium ${getROIColor(campaign.roi)}`}>ROI: {campaign.roi || 0}%</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Reach</p>
          <p className="font-semibold text-blue-600">{campaign.reach?.toLocaleString('en-IN') || 0}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Conversions</p>
          <p className="font-semibold text-purple-600">{campaign.conversions || 0}</p>
        </div>
      </div>

      {/* Channels */}
      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Channels Used</p>
        <div className="flex flex-wrap gap-2">
          {campaign.channels?.slice(0, 3).map((channel, index) => (
            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
              {channel.name}
            </span>
          ))}
          {campaign.channels?.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              +{campaign.channels.length - 3} more
            </span>
          )}
          {(!campaign.channels || campaign.channels.length === 0) && (
            <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded">
              No channels
            </span>
          )}
        </div>
      </div>

      {/* Duration */}
      <div className="mb-4 text-sm text-gray-600">
        <div className="flex items-center space-x-1 mb-1">
          <Calendar className="h-3 w-3" />
          <span>
            {campaign.startDate ? new Date(campaign.startDate).toLocaleDateString('en-IN') : 'Not set'} - 
            {campaign.endDate ? new Date(campaign.endDate).toLocaleDateString('en-IN') : 'Not set'}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Users className="h-3 w-3" />
          <span>{campaign.targetAudience || 'All Customers'}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={() => setSelectedCampaign(campaign)}
          className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors"
        >
          View Details
        </button>
        <button 
          onClick={() => setEditingCampaign(campaign)}
          className="px-3 py-2 bg-yellow-50 text-yellow-600 rounded-lg hover:bg-yellow-100 transition-colors"
        >
          <Edit className="h-4 w-4" />
        </button>
        <button 
          onClick={() => deleteCampaign(campaign.id)}
          className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  // Campaign Form Modal Component (keep the existing one)
  const CampaignFormModal = ({ campaign, onSave, onClose }) => {
    const [formData, setFormData] = useState(campaign || {
      name: '',
      type: 'Festival Campaign',
      channel: 'Multi-Channel',
      budget: '',
      startDate: '',
      endDate: '',
      targetAudience: 'All Customers',
      description: '',
      offers: [''],
      targetSegments: ['All Customers'],
      regions: ['All Locations'],
      languages: ['Hindi']
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const addOffer = () => {
      setFormData(prev => ({
        ...prev,
        offers: [...prev.offers, '']
      }));
    };

    const updateOffer = (index, value) => {
      setFormData(prev => ({
        ...prev,
        offers: prev.offers.map((offer, i) => i === index ? value : offer)
      }));
    };

    const removeOffer = (index) => {
      setFormData(prev => ({
        ...prev,
        offers: prev.offers.filter((_, i) => i !== index)
      }));
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {campaign ? 'Edit Campaign' : 'Create New Campaign'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter campaign name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Festival Campaign">Festival Campaign</option>
                    <option value="Seasonal Campaign">Seasonal Campaign</option>
                    <option value="Launch Campaign">Launch Campaign</option>
                    <option value="Retention Campaign">Retention Campaign</option>
                    <option value="Promotional Campaign">Promotional Campaign</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Primary Channel</label>
                  <select
                    value={formData.channel}
                    onChange={(e) => setFormData({...formData, channel: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Multi-Channel">Multi-Channel</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="SMS">SMS</option>
                    <option value="Digital">Digital</option>
                    <option value="Local Marketing">Local Marketing</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Budget (₹)</label>
                  <input
                    type="number"
                    required
                    placeholder="Enter budget amount"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                  <select
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="All Customers">All Customers</option>
                    <option value="VIP Customers">VIP Customers</option>
                    <option value="New Customers">New Customers</option>
                    <option value="Regular Customers">Regular Customers</option>
                    <option value="Local Residents">Local Residents</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Campaign Description</label>
                <textarea
                  placeholder="Describe the campaign objectives and strategy..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">Offers</label>
                  <button
                    type="button"
                    onClick={addOffer}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    + Add Offer
                  </button>
                </div>
                <div className="space-y-2">
                  {formData.offers.map((offer, index) => (
                    <div key={index} className="flex space-x-2">
                      <input
                        type="text"
                        placeholder="Enter offer details"
                        value={offer}
                        onChange={(e) => updateOffer(index, e.target.value)}
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <button
                        type="button"
                        onClick={() => removeOffer(index)}
                        className="px-3 py-2 text-red-600 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-6 border-t mt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700"
              >
                {campaign ? 'Update Campaign' : 'Create Campaign'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Campaign Detail Modal Component (keep the existing one)
  const CampaignDetailModal = ({ campaign, onClose }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [showNewMessage, setShowNewMessage] = useState(false);
    const [showNewChannel, setShowNewChannel] = useState(false);

    const sendNewMessage = () => {
      if (!newMessage.content.trim()) return;
      
      // Find the channel to add message to
      const channelIndex = campaign.channels.findIndex(ch => ch.name === newMessage.channel);
      if (channelIndex !== -1) {
        addMessageToChannel(campaign.id, channelIndex, newMessage);
      }
      
      setNewMessage({
        channel: 'WhatsApp',
        content: '',
        targetAudience: 'All Customers',
        scheduleDate: ''
      });
      setShowNewMessage(false);
    };

    const addNewChannel = (channelData) => {
      addChannelToCampaign(campaign.id, channelData);
      setShowNewChannel(false);
    };

    const updateCampaignStatus = (newStatus) => {
      updateCampaign(campaign.id, { status: newStatus });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-gray-900">{campaign.name}</h3>
              <p className="text-gray-600">{campaign.type} • {campaign.channel}</p>
            </div>
            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setEditingCampaign(campaign)}
                className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700"
              >
                Edit
              </button>
              <button 
                onClick={() => duplicateCampaign(campaign)}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                Duplicate
              </button>
              <button 
                onClick={() => deleteCampaign(campaign.id)}
                className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
              >
                Delete
              </button>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Status Actions */}
          <div className="p-4 bg-gray-50 border-b">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Status:</span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(campaign.status)}`}>
                {campaign.status}
              </span>
              <div className="flex space-x-2">
                {campaign.status !== 'Active' && (
                  <button
                    onClick={() => updateCampaignStatus('Active')}
                    className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
                  >
                    Start Campaign
                  </button>
                )}
                {campaign.status === 'Active' && (
                  <button
                    onClick={() => updateCampaignStatus('Paused')}
                    className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700"
                  >
                    Pause Campaign
                  </button>
                )}
                <button
                  onClick={() => updateCampaignStatus('Completed')}
                  className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
                >
                  Mark Complete
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="px-6 flex space-x-8">
              {['overview', 'channels', 'messages', 'performance', 'tasks', 'documents'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab 
                      ? 'border-blue-500 text-blue-600' 
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Total Reach</p>
                    <p className="text-2xl font-bold text-blue-600">{campaign.reach?.toLocaleString('en-IN') || 0}</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-gray-600">Conversions</p>
                    <p className="text-2xl font-bold text-green-600">{campaign.conversions || 0}</p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600">ROI</p>
                    <p className="text-2xl font-bold text-purple-600">{campaign.roi || 0}%</p>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-gray-600">Budget Used</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {campaign.budget ? Math.round(((campaign.spent || 0) / campaign.budget) * 100) : 0}%
                    </p>
                  </div>
                </div>

                {/* Campaign Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Campaign Information</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Status</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Duration</span>
                        <span className="text-sm font-medium">
                          {campaign.startDate ? new Date(campaign.startDate).toLocaleDateString('en-IN') : 'Not set'} - 
                          {campaign.endDate ? new Date(campaign.endDate).toLocaleDateString('en-IN') : 'Not set'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Budget</span>
                        <span className="text-sm font-medium">{formatIndianCurrency(campaign.budget)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Created By</span>
                        <span className="text-sm font-medium">{campaign.createdBy || 'Current User'}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Target Audience</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600 mb-2">Segments</p>
                        <div className="flex flex-wrap gap-2">
                          {campaign.targetSegments?.map((segment, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                              {segment}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 mb-2">Regions</p>
                        <div className="flex flex-wrap gap-2">
                          {campaign.regions?.map((region, index) => (
                            <span key={index} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                              {region}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Campaign Offers */}
                {campaign.offers && campaign.offers.length > 0 && (
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-4">Campaign Offers</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {campaign.offers.map((offer, index) => (
                        <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                          <Gift className="h-5 w-5 text-green-600" />
                          <span className="text-sm text-gray-900">{offer}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Campaign Description */}
                {campaign.description && (
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-3">Campaign Description</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">{campaign.description}</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'channels' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-medium text-gray-900">Channel Performance</h4>
                  <button
                    onClick={() => setShowNewChannel(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Channel</span>
                  </button>
                </div>

                {showNewChannel && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-900 mb-4">Add New Channel</h5>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Channel Name</label>
                        <input
                          type="text"
                          placeholder="Enter channel name"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => addNewChannel({ name: 'New Channel' })}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Add Channel
                        </button>
                        <button
                          onClick={() => setShowNewChannel(false)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {campaign.channels?.map((channel, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <h5 className="font-medium text-gray-900">{channel.name}</h5>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(channel.status)}`}>
                            {channel.status}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-green-600">{formatIndianCurrency(channel.cost)}</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-xs text-gray-500">Reach</p>
                          <p className="font-medium">{channel.reach?.toLocaleString('en-IN') || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Engagement</p>
                          <p className="font-medium">{channel.engagement || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Conversions</p>
                          <p className="font-medium text-purple-600">{channel.conversions || 0}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Cost per Conversion</p>
                          <p className="font-medium text-orange-600">
                            {channel.conversions > 0 ? formatIndianCurrency(channel.cost / channel.conversions) : 'N/A'}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {(!campaign.channels || campaign.channels.length === 0) && (
                    <div className="text-center py-8 text-gray-500">
                      <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                      <p>No channels added yet</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-medium text-gray-900">Campaign Messages</h4>
                  <button
                    onClick={() => setShowNewMessage(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Send className="h-4 w-4" />
                    <span>New Message</span>
                  </button>
                </div>

                {showNewMessage && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h5 className="font-medium text-gray-900 mb-4">Create New Message</h5>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Channel</label>
                          <select
                            value={newMessage.channel}
                            onChange={(e) => setNewMessage({...newMessage, channel: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="WhatsApp">WhatsApp</option>
                            <option value="SMS">SMS</option>
                            <option value="Email">Email</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                          <select
                            value={newMessage.targetAudience}
                            onChange={(e) => setNewMessage({...newMessage, targetAudience: e.target.value})}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="All Customers">All Customers</option>
                            <option value="VIP Customers">VIP Customers</option>
                            <option value="New Customers">New Customers</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Message Content</label>
                        <textarea
                          placeholder="Enter your message content..."
                          value={newMessage.content}
                          onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                          rows="4"
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Schedule (Optional)</label>
                        <input
                          type="datetime-local"
                          value={newMessage.scheduleDate}
                          onChange={(e) => setNewMessage({...newMessage, scheduleDate: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={sendNewMessage}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                        >
                          Send Message
                        </button>
                        <button
                          onClick={() => setShowNewMessage(false)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {campaign.channels?.map((channel) => (
                    channel.messages?.map((message) => (
                      <div key={message.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className="font-medium text-gray-900">{channel.name}</span>
                            <span className="text-sm text-gray-500">
                              {message.sentDate ? new Date(message.sentDate).toLocaleDateString('en-IN') : 'No date'}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-sm text-green-600">{message.sent || 0} sent</span>
                            <span className="text-sm text-blue-600">{message.opened || 0} opened</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-3 bg-gray-50 p-3 rounded">{message.content}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>Delivered: {message.delivered || 0} • Clicked: {message.clicked || 0}</span>
                          <div className="flex items-center space-x-2">
                            <button className="text-blue-600 hover:text-blue-700">Resend</button>
                            <button className="text-gray-400 hover:text-gray-600">
                              <Copy className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  ))}
                  {(!campaign.channels || campaign.channels.flatMap(ch => ch.messages || []).length === 0) && (
                    <div className="text-center py-8 text-gray-500">
                      <Send className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                      <p>No messages sent yet</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="space-y-6">
                <h4 className="text-lg font-medium text-gray-900">Campaign Performance</h4>
                
                {/* Performance Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Average Daily Reach</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {campaign.performance?.dailyReach ? 
                        Math.round(campaign.performance.dailyReach.reduce((a, b) => a + b, 0) / campaign.performance.dailyReach.length).toLocaleString('en-IN') : 0
                      }
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Average Daily Conversions</p>
                    <p className="text-2xl font-bold text-green-600">
                      {campaign.performance?.dailyConversions ? 
                        Math.round(campaign.performance.dailyConversions.reduce((a, b) => a + b, 0) / campaign.performance.dailyConversions.length) : 0
                      }
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Conversion Rate</p>
                    <p className="text-2xl font-bold text-purple-600">
                      {campaign.reach > 0 ? ((campaign.conversions / campaign.reach) * 100).toFixed(1) : 0}%
                    </p>
                  </div>
                </div>

                {/* Channel Performance */}
                <div>
                  <h5 className="font-medium text-gray-900 mb-4">Performance by Channel</h5>
                  <div className="space-y-3">
                    {campaign.performance?.channelPerformance?.map((channel, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <span className="font-medium">{channel.name}</span>
                        <div className="flex items-center space-x-4">
                          <span className="text-sm text-gray-600">{channel.value} conversions</span>
                          <span className="text-sm text-green-600">
                            {campaign.conversions > 0 ? ((channel.value / campaign.conversions) * 100).toFixed(1) : 0}%
                          </span>
                        </div>
                      </div>
                    ))}
                    {(!campaign.performance?.channelPerformance || campaign.performance.channelPerformance.length === 0) && (
                      <p className="text-center py-4 text-gray-500">No performance data available</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'tasks' && (
              <div className="space-y-6">
                <h4 className="text-lg font-medium text-gray-900">Campaign Tasks</h4>
                <div className="space-y-3">
                  {campaign.tasks?.map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <input
                          type="checkbox"
                          checked={task.status === 'completed'}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <div>
                          <p className={`font-medium ${task.status === 'completed' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                            {task.title}
                          </p>
                          <p className="text-sm text-gray-500">
                            Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString('en-IN') : 'Not set'} • 
                            Assigned to: {task.assignedTo || 'Unassigned'}
                          </p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        task.status === 'completed' ? 'bg-green-100 text-green-800' :
                        task.status === 'in-progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {task.status}
                      </span>
                    </div>
                  ))}
                  {(!campaign.tasks || campaign.tasks.length === 0) && (
                    <p className="text-center py-4 text-gray-500">No tasks created yet</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="space-y-6">
                <h4 className="text-lg font-medium text-gray-900">Campaign Documents</h4>
                <div className="space-y-3">
                  {campaign.documents?.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <FileTextIcon className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="font-medium text-gray-900">{doc.name}</p>
                          <p className="text-sm text-gray-500">{doc.size}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-700">
                          <Download className="h-4 w-4" />
                        </button>
                        <button className="text-gray-400 hover:text-gray-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {(!campaign.documents || campaign.documents.length === 0) && (
                    <p className="text-center py-4 text-gray-500">No documents uploaded yet</p>
                  )}
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                  <UploadCloud className="h-4 w-4" />
                  <span>Upload Document</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Main View Components
  const CampaignOverview = () => {
    return (
      <div className="space-y-6">
        {/* Campaign Cards */}
        {filteredCampaigns.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <Megaphone className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No campaigns found</h3>
            <p className="text-gray-600 mb-6">Create your first marketing campaign to get started</p>
            <button 
              onClick={() => setShowCampaignModal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Campaign
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredCampaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        )}
      </div>
    );
  };

  const CampaignTemplates = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Campaign Templates</h3>
            <p className="text-gray-600">Choose from pre-built templates designed for Indian retail businesses</p>
          </div>
          <button 
            onClick={() => setShowTemplateModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>New Template</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campaignTemplates.map((template) => (
            <div key={template.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{template.name}</h4>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">{template.category}</span>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => createCampaign({ 
                      name: `${template.name} - ${new Date().toLocaleDateString()}`,
                      type: `${template.category} Campaign`,
                      description: template.description,
                      offers: template.offers,
                      targetAudience: template.targetAudience
                    })}
                    className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                  >
                    Use
                  </button>
                  <button 
                    onClick={() => setEditingTemplate(template)}
                    className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700"
                  >
                    <Edit className="h-3 w-3" />
                  </button>
                  <button 
                    onClick={() => deleteTemplate(template.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Recommended Channels</p>
                  <div className="flex flex-wrap gap-1">
                    {template.channels.map((channel, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                        {channel}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-gray-500">Budget Range</p>
                    <p className="font-medium">{template.estimatedBudget}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="font-medium">{template.duration}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs text-gray-500">Expected ROI</p>
                  <p className="font-medium text-green-600">{template.targetROI}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Target Audience</p>
                  <p className="text-xs text-gray-600">{template.targetAudience}</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Best For</p>
                  <p className="text-xs text-gray-600">{template.bestFor}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const MarketingChannels = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Marketing Channels for Indian Retail</h3>
            <p className="text-gray-600">Choose the best channels for your target audience and budget</p>
          </div>
          <button 
            onClick={() => setShowChannelModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Channel</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {marketingChannels.map((channel, index) => (
            <div key={channel.id || index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    {channel.icon === 'MessageSquare' && <MessageSquare className="h-6 w-6 text-blue-600" />}
                    {channel.icon === 'Smartphone' && <Smartphone className="h-6 w-6 text-blue-600" />}
                    {channel.icon === 'Speaker' && <Speaker className="h-6 w-6 text-blue-600" />}
                    {channel.icon === 'Mail' && <Mail className="h-6 w-6 text-blue-600" />}
                    {channel.icon === 'Megaphone' && <Megaphone className="h-6 w-6 text-blue-600" />}
                    {channel.icon === 'Users' && <Users className="h-6 w-6 text-blue-600" />}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{channel.name}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        channel.roi === 'Excellent' ? 'bg-green-100 text-green-800' :
                        channel.roi === 'Good' ? 'bg-blue-100 text-blue-800' :
                        channel.roi === 'Moderate' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        ROI: {channel.roi}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setEditingChannel(channel)}
                    className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700"
                  >
                    <Edit className="h-3 w-3" />
                  </button>
                  <button 
                    onClick={() => deleteChannel(channel.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{channel.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-xs text-gray-500">Reach</p>
                  <p className="font-medium">{channel.reach}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Cost</p>
                  <p className="font-medium">{channel.cost}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Engagement</p>
                  <p className="font-medium">{channel.engagement}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Setup Time</p>
                  <p className="font-medium">{channel.setupTime}</p>
                </div>
              </div>
              
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-700 mb-1">Best For</p>
                <p className="text-xs text-gray-600">{channel.bestFor}</p>
              </div>
              
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-700 mb-1">Average Cost</p>
                <p className="text-xs text-blue-600">{channel.averageCost}</p>
              </div>

              <div className="mb-3">
                <p className="text-xs font-medium text-gray-700 mb-1">Target Audience</p>
                <p className="text-xs text-gray-600">{channel.audience}</p>
              </div>
              
              <div>
                <p className="text-xs font-medium text-gray-700 mb-2">Key Features</p>
                <div className="flex flex-wrap gap-1">
                  {channel.features.map((feature, featureIndex) => (
                    <span key={featureIndex} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CustomerSegments = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Customer Segments</h3>
            <p className="text-gray-600">Target your campaigns to specific customer groups for better results</p>
          </div>
          <button 
            onClick={() => setShowSegmentModal(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Segment</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {customerSegments.map((segment, index) => (
            <div key={segment.id || index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">{segment.name}</h4>
                  <p className="text-sm text-gray-600">{segment.count} customers</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => setEditingSegment(segment)}
                    className="px-3 py-1 bg-yellow-600 text-white rounded text-sm hover:bg-yellow-700"
                  >
                    <Edit className="h-3 w-3" />
                  </button>
                  <button 
                    onClick={() => deleteSegment(segment.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mb-4">{segment.description}</p>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-gray-500">Avg Order Value</p>
                    <p className="font-medium">{segment.avgOrderValue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Purchase Frequency</p>
                    <p className="font-medium">{segment.frequency}</p>
                  </div>
                </div>
                
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-2">Preferences</p>
                  <div className="flex flex-wrap gap-1">
                    {segment.preferences.map((preference, prefIndex) => (
                      <span key={prefIndex} className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                        {preference}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Marketing Campaigns</h1>
            <p className="text-gray-600">Create and manage marketing campaigns for Indian retail businesses</p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={() => setShowImportModal(true)}
              className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
            >
              <Upload size={16} />
              <span>Import</span>
            </button>
            <button 
              onClick={() => setShowExportModal(true)}
              className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
            <button
              onClick={() => setShowCampaignModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Create Campaign</span>
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Budget</p>
                <p className="text-3xl font-bold text-gray-900">{formatIndianCurrency(totalBudget)}</p>
                <p className="text-xs text-gray-500 mt-1">Spent: {formatIndianCurrency(totalSpent)}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <IndianRupee className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Campaign Revenue</p>
                <p className="text-3xl font-bold text-green-600">{formatIndianCurrency(totalRevenue)}</p>
                <p className="text-xs text-gray-500 mt-1">Generated Revenue</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Campaigns</p>
                <p className="text-3xl font-bold text-purple-600">{activeCampaigns}</p>
                <p className="text-xs text-gray-500 mt-1">Running Now</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <Activity className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average ROI</p>
                <p className="text-3xl font-bold text-orange-600">{Math.round(avgROI)}%</p>
                <p className="text-xs text-gray-500 mt-1">Return on Investment</p>
              </div>
              <div className="bg-orange-100 p-3 rounded-full">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                  <input
                    type="text"
                    placeholder="Search campaigns..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="All">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Completed">Completed</option>
                  <option value="Draft">Draft</option>
                </select>

                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="All">All Types</option>
                  <option value="Festival Campaign">Festival</option>
                  <option value="Seasonal Campaign">Seasonal</option>
                  <option value="Launch Campaign">Launch</option>
                  <option value="Retention Campaign">Retention</option>
                </select>
              </div>
              
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Filter size={16} />
                  <span>More Filters</span>
                </button>

                {bulkSelected.length > 0 && (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-blue-600 font-medium">
                      {bulkSelected.length} selected
                    </span>
                    <select
                      onChange={(e) => bulkUpdateStatus(e.target.value)}
                      className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Update Status</option>
                      <option value="Active">Active</option>
                      <option value="Paused">Paused</option>
                      <option value="Completed">Completed</option>
                    </select>
                    <button 
                      onClick={bulkDeleteCampaigns}
                      className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                    >
                      Delete
                    </button>
                    <button 
                      onClick={() => setBulkSelected([])}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>
            </div>

            {showFilters && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="number"
                        placeholder="Min"
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <span className="text-gray-500">to</span>
                      <input
                        type="number"
                        placeholder="Max"
                        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ROI Threshold</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="all">Any ROI</option>
                      <option value="high">High (500%+)</option>
                      <option value="medium">Medium (200-500%)</option>
                      <option value="low">Low (Below 200%)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Created By</label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option value="all">All Users</option>
                      <option value="Current User">Current User</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-end space-x-3 mt-4">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50">
                    Reset Filters
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">
                    Apply Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tab Navigation */}
          <div className="px-6">
            <nav className="flex space-x-8">
              <button
                onClick={() => setActiveTab('campaigns')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'campaigns' 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Active Campaigns
              </button>
              <button
                onClick={() => setActiveTab('templates')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'templates' 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Campaign Templates
              </button>
              <button
                onClick={() => setActiveTab('channels')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'channels' 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Marketing Channels
              </button>
              <button
                onClick={() => setActiveTab('segments')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'segments' 
                    ? 'border-blue-500 text-blue-600' 
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Customer Segments
              </button>
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div>
        {activeTab === 'campaigns' && <CampaignOverview />}
        {activeTab === 'templates' && <CampaignTemplates />}
        {activeTab === 'channels' && <MarketingChannels />}
        {activeTab === 'segments' && <CustomerSegments />}
      </div>

      {/* Campaign Form Modal */}
      {showCampaignModal && (
        <CampaignFormModal
          onSave={createCampaign}
          onClose={() => setShowCampaignModal(false)}
        />
      )}

      {/* Campaign Edit Modal */}
      {editingCampaign && (
        <CampaignFormModal
          campaign={editingCampaign}
          onSave={(updatedData) => updateCampaign(editingCampaign.id, updatedData)}
          onClose={() => setEditingCampaign(null)}
        />
      )}

      {/* Campaign Detail Modal */}
      {selectedCampaign && (
        <CampaignDetailModal 
          campaign={selectedCampaign} 
          onClose={() => setSelectedCampaign(null)} 
        />
      )}

      {/* Import/Export Modals */}
      {showImportModal && <ImportModal />}
      {showExportModal && <ExportModal />}

      {/* Template Modal */}
      {showTemplateModal && (
        <TemplateFormModal
          onSave={createTemplate}
          onClose={() => setShowTemplateModal(false)}
        />
      )}

      {editingTemplate && (
        <TemplateFormModal
          template={editingTemplate}
          onSave={(updatedData) => updateTemplate(editingTemplate.id, updatedData)}
          onClose={() => setEditingTemplate(null)}
        />
      )}

      {/* Channel Modal */}
      {showChannelModal && (
        <ChannelFormModal
          onSave={createChannel}
          onClose={() => setShowChannelModal(false)}
        />
      )}

      {editingChannel && (
        <ChannelFormModal
          channel={editingChannel}
          onSave={(updatedData) => updateChannel(editingChannel.id, updatedData)}
          onClose={() => setEditingChannel(null)}
        />
      )}

      {/* Segment Modal */}
      {showSegmentModal && (
        <SegmentFormModal
          onSave={createSegment}
          onClose={() => setShowSegmentModal(false)}
        />
      )}

      {editingSegment && (
        <SegmentFormModal
          segment={editingSegment}
          onSave={(updatedData) => updateSegment(editingSegment.id, updatedData)}
          onClose={() => setEditingSegment(null)}
        />
      )}
    </div>
  );
};

export default IndianRetailMarketingCampaigns;