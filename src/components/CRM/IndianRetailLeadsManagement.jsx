import React, { useState, useEffect } from 'react';
import { 
  UserPlus, 
  Phone, 
  Mail, 
  Calendar, 
  IndianRupee, 
  TrendingUp,
  Filter,
  Search,
  MoreVertical,
  Eye,
  Edit,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  Tag,
  MapPin,
  Building,
  Store,
  Smartphone,
  MessageSquare,
  FileText,
  Target,
  Users,
  AlertCircle,
  Truck,
  Package,
  CreditCard,
  Gift,
  Home,
  Building2,
  ShoppingCart,
  Percent,
  Activity,
  Calendar as CalendarIcon,
  PlusCircle,
  Download,
  Upload,
  BarChart3,
  PieChart,
  ChevronDown,
  ChevronUp,
  Play,
  Pause,
  Zap,
  Crown,
  Award,
  UserCheck,
  PhoneCall,
  Video,
  Send,
  FileText as FileTextIcon,
  Trash2,
  Share2,
  Copy,
  RefreshCw,
  X,
  Save
} from 'lucide-react';

// Custom hook for localStorage persistence
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      if (typeof window === 'undefined') return initialValue;
      
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsed = JSON.parse(item);
        return Array.isArray(parsed) ? parsed : initialValue;
      }
      return initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      if (typeof window === 'undefined') return;
      
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};

const IndianRetailLeadsManagement = () => {
  const [leads, setLeads] = useLocalStorage('retailLeads', []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterBusinessType, setFilterBusinessType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedLead, setSelectedLead] = useState(null);
  const [showAddLead, setShowAddLead] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('score');
  const [expandedLead, setExpandedLead] = useState(null);
  const [newInteraction, setNewInteraction] = useState({
    type: 'Phone Call',
    summary: '',
    nextAction: '',
    duration: ''
  });
  const [editingLead, setEditingLead] = useState(null);

  // Filter options
  const stages = ['All', 'New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Won', 'Lost'];
  const priorities = ['All', 'High', 'Medium', 'Low'];
  const businessTypes = ['All', 'General Store', 'Kirana Store', 'Mini Mart', 'Super Market', 'Wholesale', 'Distributor'];
  const statuses = ['All', 'Hot Lead', 'Warm Lead', 'Cold Lead'];
  const interactionTypes = ['Phone Call', 'WhatsApp', 'Email', 'Meeting', 'Store Visit', 'Video Call'];
  const leadSources = ['WhatsApp Inquiry', 'Direct Walk-in', 'Referral', 'Website', 'Social Media', 'Campaign', 'Cold Call'];

  // Color mappings
  const stageColors = {
    'New': 'bg-gray-100 text-gray-800',
    'Contacted': 'bg-blue-100 text-blue-800',
    'Qualified': 'bg-yellow-100 text-yellow-800',
    'Proposal Sent': 'bg-purple-100 text-purple-800',
    'Negotiation': 'bg-orange-100 text-orange-800',
    'Won': 'bg-green-100 text-green-800',
    'Lost': 'bg-red-100 text-red-800'
  };

  const priorityColors = {
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-yellow-100 text-yellow-800',
    'Low': 'bg-green-100 text-green-800'
  };

  const statusColors = {
    'Hot Lead': 'bg-yellow-100 text-yellow-800',
    'Warm Lead': 'bg-blue-100 text-blue-800',
    'Cold Lead': 'bg-gray-100 text-gray-800'
  };

  // Enhanced export functionality
  const exportLeads = () => {
    try {
      const dataStr = JSON.stringify(leads, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `leads-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      alert('Leads exported successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    }
  };

  // Enhanced import functionality
  const importLeads = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedLeads = JSON.parse(e.target.result);
        
        if (Array.isArray(importedLeads)) {
          // Merge with existing leads, avoiding duplicates by ID
          const existingIds = new Set(leads.map(lead => lead.id));
          const newLeads = importedLeads.filter(lead => !existingIds.has(lead.id));
          
          setLeads(prevLeads => [...prevLeads, ...newLeads]);
          setShowImportModal(false);
          alert(`Successfully imported ${newLeads.length} leads!`);
        } else {
          alert('Invalid file format. Please upload a valid JSON file.');
        }
      } catch (error) {
        console.error('Import failed:', error);
        alert('Failed to import leads. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  // Backup functionality
  const backupData = () => {
    const backup = {
      leads: leads,
      timestamp: new Date().toISOString(),
      version: '1.0'
    };
    
    const dataStr = JSON.stringify(backup, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `leads-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    alert('Backup created successfully!');
  };

  const restoreData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const backup = JSON.parse(e.target.result);
        
        if (backup.leads && Array.isArray(backup.leads)) {
          if (window.confirm('This will replace all current leads. Are you sure?')) {
            setLeads(backup.leads);
            alert('Data restored successfully!');
          }
        } else {
          alert('Invalid backup file.');
        }
      } catch (error) {
        console.error('Restore failed:', error);
        alert('Failed to restore backup. Please check the file.');
      }
    };
    reader.readAsText(file);
  };

  // Filter leads based on criteria
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      lead.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStage = filterStage === 'All' || lead.stage === filterStage;
    const matchesPriority = filterPriority === 'All' || lead.priority === filterPriority;
    const matchesBusinessType = filterBusinessType === 'All' || lead.businessType === filterBusinessType;
    const matchesStatus = filterStatus === 'All' || lead.status === filterStatus;

    return matchesSearch && matchesStage && matchesPriority && matchesBusinessType && matchesStatus;
  });

  // Sort leads
  const sortedLeads = [...filteredLeads].sort((a, b) => {
    switch (sortBy) {
      case 'score':
        return b.score - a.score;
      case 'value':
        return b.estimatedValue - a.estimatedValue;
      case 'date':
        return new Date(b.createdDate) - new Date(a.createdDate);
      default:
        return 0;
    }
  });

  // Calculate metrics
  const totalLeads = leads.length;
  const hotLeads = leads.filter(l => l.status === 'Hot Lead').length;
  const warmLeads = leads.filter(l => l.status === 'Warm Lead').length;
  const coldLeads = leads.filter(l => l.status === 'Cold Lead').length;
  const totalValue = leads.reduce((sum, l) => sum + l.estimatedValue, 0);
  const avgScore = leads.length > 0 ? Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length) : 0;
  const conversionRate = leads.length > 0 ? Math.round((leads.filter(l => l.stage === 'Won').length / leads.length) * 100) : 0;

  // CRUD Operations
  const addLead = (leadData) => {
    const newLead = {
      id: Date.now(),
      interactions: [],
      documents: [],
      competitorAnalysis: {
        currentSupplier: '',
        pricingGap: '0%',
        serviceGaps: []
      },
      family: {
        spouse: '',
        children: 0
      },
      ...leadData,
      createdDate: new Date().toISOString().split('T')[0],
      lastActivity: new Date().toISOString().split('T')[0],
      nextFollowUp: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    };
    setLeads(prev => [...prev, newLead]);
  };

  const updateLead = (id, updatedData) => {
    setLeads(prev => 
      prev.map(lead => 
        lead.id === id ? { ...lead, ...updatedData } : lead
      )
    );
  };

  const deleteLead = (id) => {
    setLeads(prev => prev.filter(lead => lead.id !== id));
  };

  const deleteLeads = (ids) => {
    setLeads(prev => prev.filter(lead => !ids.includes(lead.id)));
    setBulkSelected([]);
  };

  // Lead actions
  const updateLeadStage = (leadId, newStage) => {
    setLeads(leads.map(lead => 
      lead.id === leadId ? { 
        ...lead, 
        stage: newStage, 
        lastActivity: new Date().toISOString().split('T')[0] 
      } : lead
    ));
  };

  const updateLeadPriority = (leadId, newPriority) => {
    setLeads(leads.map(lead => 
      lead.id === leadId ? { ...lead, priority: newPriority } : lead
    ));
  };

  const addInteraction = (leadId, interaction) => {
    const newInteractionWithId = {
      ...interaction,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      agent: 'Current User',
      status: 'completed'
    };

    setLeads(leads.map(lead => 
      lead.id === leadId ? { 
        ...lead, 
        interactions: [newInteractionWithId, ...lead.interactions],
        lastActivity: new Date().toISOString().split('T')[0]
      } : lead
    ));

    setNewInteraction({
      type: 'Phone Call',
      summary: '',
      nextAction: '',
      duration: ''
    });
  };

  // Bulk operations
  const bulkUpdateStage = (newStage) => {
    setLeads(leads.map(lead => 
      bulkSelected.includes(lead.id) ? { ...lead, stage: newStage } : lead
    ));
    setBulkSelected([]);
  };

  const bulkUpdatePriority = (newPriority) => {
    setLeads(leads.map(lead => 
      bulkSelected.includes(lead.id) ? { ...lead, priority: newPriority } : lead
    ));
    setBulkSelected([]);
  };

  const bulkUpdateStatus = (newStatus) => {
    setLeads(leads.map(lead => 
      bulkSelected.includes(lead.id) ? { ...lead, status: newStatus } : lead
    ));
    setBulkSelected([]);
  };

  const handleBulkSelect = (leadId) => {
    setBulkSelected(prev =>
      prev.includes(leadId)
        ? prev.filter(id => id !== leadId)
        : [...prev, leadId]
    );
  };

  const handleSelectAll = () => {
    if (bulkSelected.length === sortedLeads.length) {
      setBulkSelected([]);
    } else {
      setBulkSelected(sortedLeads.map(lead => lead.id));
    }
  };

  // Utility functions
  const formatIndianCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const calculateDaysInStage = (createdDate) => {
    const today = new Date();
    const created = new Date(createdDate);
    const diffTime = Math.abs(today - created);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-50';
    if (score >= 60) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  // Import Modal Component
  const ImportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Import Leads</h3>
          <button 
            onClick={() => setShowImportModal(false)}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">Import Instructions</h4>
            <p className="text-sm text-blue-700">
              Upload a JSON file containing leads data. You can export your current leads first to see the format.
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select JSON File
            </label>
            <input
              type="file"
              accept=".json"
              onChange={importLeads}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <button
              onClick={() => setShowImportModal(false)}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={exportLeads}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download Template</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Lead Form Component
  const LeadForm = ({ lead, onSave, onCancel }) => {
    const [formData, setFormData] = useState(lead || {
      name: '',
      email: '',
      phone: '',
      whatsapp: '',
      company: '',
      businessType: 'General Store',
      source: 'WhatsApp Inquiry',
      score: 50,
      estimatedValue: 0,
      stage: 'New',
      assignedTo: '',
      priority: 'Medium',
      address: '',
      area: '',
      city: '',
      state: '',
      pincode: '',
      gstNumber: '',
      businessYears: 0,
      monthlyTurnover: 0,
      currentSuppliers: [],
      painPoints: [],
      requirements: [],
      products: [],
      preferredBrands: [],
      paymentPreference: 'Cash',
      creditRequirement: 0,
      notes: '',
      status: 'Warm Lead',
      segment: 'SMB',
      language: 'Hindi',
      referredBy: ''
    });

    const [newPainPoint, setNewPainPoint] = useState('');
    const [newRequirement, setNewRequirement] = useState('');
    const [newProduct, setNewProduct] = useState('');
    const [newBrand, setNewBrand] = useState('');
    const [newSupplier, setNewSupplier] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const addArrayItem = (field, value, setValue) => {
      if (value.trim() && !formData[field].includes(value.trim())) {
        setFormData({
          ...formData,
          [field]: [...formData[field], value.trim()]
        });
        setValue('');
      }
    };

    const removeArrayItem = (field, itemToRemove) => {
      setFormData({
        ...formData,
        [field]: formData[field].filter(item => item !== itemToRemove)
      });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {lead ? 'Edit Lead' : 'Add New Lead'}
            </h3>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Personal Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({...formData, language: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="Hindi">Hindi</option>
                    <option value="English">English</option>
                    <option value="Regional">Regional</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Referred By</label>
                  <input
                    type="text"
                    value={formData.referredBy}
                    onChange={(e) => setFormData({...formData, referredBy: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Business Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Business Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company *</label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                  <select
                    value={formData.businessType}
                    onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {businessTypes.filter(type => type !== 'All').map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Years</label>
                  <input
                    type="number"
                    value={formData.businessYears}
                    onChange={(e) => setFormData({...formData, businessYears: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
                  <input
                    type="text"
                    value={formData.area}
                    onChange={(e) => setFormData({...formData, area: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({...formData, pincode: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                  <input
                    type="text"
                    value={formData.gstNumber}
                    onChange={(e) => setFormData({...formData, gstNumber: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Lead Classification */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Lead Classification</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {statuses.filter(status => status !== 'All').map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stage</label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({...formData, stage: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {stages.filter(stage => stage !== 'All').map(stage => (
                      <option key={stage} value={stage}>{stage}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({...formData, priority: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {priorities.filter(priority => priority !== 'All').map(priority => (
                      <option key={priority} value={priority}>{priority}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
                  <select
                    value={formData.source}
                    onChange={(e) => setFormData({...formData, source: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {leadSources.map(source => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Financial Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Financial Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lead Score</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.score}
                    onChange={(e) => setFormData({...formData, score: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Value (₹)</label>
                  <input
                    type="number"
                    value={formData.estimatedValue}
                    onChange={(e) => setFormData({...formData, estimatedValue: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Turnover (₹)</label>
                  <input
                    type="number"
                    value={formData.monthlyTurnover}
                    onChange={(e) => setFormData({...formData, monthlyTurnover: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Credit Requirement (₹)</label>
                  <input
                    type="number"
                    value={formData.creditRequirement}
                    onChange={(e) => setFormData({...formData, creditRequirement: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Arrays Management */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pain Points */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Pain Points</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.painPoints.map((point, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 bg-red-100 text-red-800 text-sm rounded-full">
                      {point}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('painPoints', point)}
                        className="ml-1 text-red-600 hover:text-red-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newPainPoint}
                    onChange={(e) => setNewPainPoint(e.target.value)}
                    placeholder="Add pain point..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => addArrayItem('painPoints', newPainPoint, setNewPainPoint)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Requirements */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Requirements</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.requirements.map((req, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {req}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('requirements', req)}
                        className="ml-1 text-green-600 hover:text-green-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newRequirement}
                    onChange={(e) => setNewRequirement(e.target.value)}
                    placeholder="Add requirement..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => addArrayItem('requirements', newRequirement, setNewRequirement)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Products */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Products</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.products.map((product, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {product}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('products', product)}
                        className="ml-1 text-blue-600 hover:text-blue-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newProduct}
                    onChange={(e) => setNewProduct(e.target.value)}
                    placeholder="Add product..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => addArrayItem('products', newProduct, setNewProduct)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Brands */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Preferred Brands</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.preferredBrands.map((brand, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                      {brand}
                      <button
                        type="button"
                        onClick={() => removeArrayItem('preferredBrands', brand)}
                        className="ml-1 text-purple-600 hover:text-purple-800"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={newBrand}
                    onChange={(e) => setNewBrand(e.target.value)}
                    placeholder="Add brand..."
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => addArrayItem('preferredBrands', newBrand, setNewBrand)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            {/* Payment Preference */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Payment Preference</h4>
              <select
                value={formData.paymentPreference}
                onChange={(e) => setFormData({...formData, paymentPreference: e.target.value})}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Card">Card</option>
                <option value="Credit">Credit</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>

            {/* Notes */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Notes</h4>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add any notes about this lead..."
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
              >
                <Save className="h-4 w-4" />
                <span>{lead ? 'Update Lead' : 'Add Lead'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Enhanced Lead Card Component
  const LeadCard = ({ lead }) => (
    <div className="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-all duration-300">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              {lead.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{lead.name}</h3>
              <p className="text-sm text-gray-500">{lead.company}</p>
              <p className="text-xs text-gray-400">{lead.businessType}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingLead(editingLead === lead.id ? null : lead.id);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <MoreVertical className="h-4 w-4" />
              </button>
              {editingLead === lead.id && (
                <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-32">
                  <button
                    onClick={() => {
                      setSelectedLead(lead);
                      setEditingLead(null);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedLead(lead);
                      setShowAddLead(true);
                      setEditingLead(null);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                  >
                    <Edit className="h-4 w-4" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => {
                      deleteLead(lead.id);
                      setEditingLead(null);
                    }}
                    className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </button>
                </div>
              )}
            </div>
            <input
              type="checkbox"
              checked={bulkSelected.includes(lead.id)}
              onChange={() => handleBulkSelect(lead.id)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[lead.status] || 'bg-gray-100 text-gray-800'}`}>
            {lead.status}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${stageColors[lead.stage]}`}>
            {lead.stage}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${priorityColors[lead.priority]}`}>
            {lead.priority}
          </span>
        </div>

        {/* Lead Score */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Lead Score</span>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getScoreColor(lead.score)}`}>
              {lead.score}/100
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${
                lead.score >= 80 ? 'bg-green-500' : 
                lead.score >= 60 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{width: `${lead.score}%`}}
            ></div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <Phone className="h-4 w-4 mr-2 text-blue-500" />
            {lead.phone}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-red-500" />
            {lead.area}, {lead.city}
          </div>
        </div>

        {/* Business Info */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-xs text-gray-500">Estimated Value</p>
            <p className="font-semibold text-green-600">{formatIndianCurrency(lead.estimatedValue)}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Monthly Turnover</p>
            <p className="font-semibold text-blue-600">{formatIndianCurrency(lead.monthlyTurnover)}</p>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Last Activity:</span>
            <span className="font-medium">{new Date(lead.lastActivity).toLocaleDateString('en-IN')}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Next Follow-up:</span>
            <span className="font-medium text-blue-600">{new Date(lead.nextFollowUp).toLocaleDateString('en-IN')}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => setSelectedLead(lead)}
            className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors"
          >
            View Details
          </button>
          <button className="px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
            <Phone className="h-4 w-4" />
          </button>
          <button className="px-3 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors">
            <MessageSquare className="h-4 w-4" />
          </button>
        </div>

        {/* Expandable Section */}
        {expandedLead === lead.id && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-2">Recent Interactions</p>
                {lead.interactions.slice(0, 2).map((interaction) => (
                  <div key={interaction.id} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded">
                    <span className="text-gray-600">{interaction.type}</span>
                    <span className="text-gray-500">{new Date(interaction.date).toLocaleDateString('en-IN')}</span>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <select
                  value={lead.stage}
                  onChange={(e) => updateLeadStage(lead.id, e.target.value)}
                  className="flex-1 text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {stages.filter(stage => stage !== 'All').map(stage => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>
                <select
                  value={lead.priority}
                  onChange={(e) => updateLeadPriority(lead.id, e.target.value)}
                  className="flex-1 text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {priorities.filter(priority => priority !== 'All').map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Expand Button */}
        <button
          onClick={() => setExpandedLead(expandedLead === lead.id ? null : lead.id)}
          className="w-full mt-3 py-2 text-center text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          {expandedLead === lead.id ? (
            <span className="flex items-center justify-center">
              Show Less <ChevronUp className="h-4 w-4 ml-1" />
            </span>
          ) : (
            <span className="flex items-center justify-center">
              Quick Actions <ChevronDown className="h-4 w-4 ml-1" />
            </span>
          )}
        </button>
      </div>
    </div>
  );

  // List View Component
  const LeadListItem = ({ lead }) => (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 flex-1">
          <input
            type="checkbox"
            checked={bulkSelected.includes(lead.id)}
            onChange={() => handleBulkSelect(lead.id)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {lead.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-gray-900 truncate">{lead.name}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[lead.status] || 'bg-gray-100 text-gray-800'}`}>
                {lead.status}
              </span>
            </div>
            <p className="text-sm text-gray-600 truncate">{lead.company} • {lead.businessType}</p>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-sm">
          <div className="text-right">
            <p className="font-semibold text-green-600">{formatIndianCurrency(lead.estimatedValue)}</p>
            <p className="text-gray-500">Value</p>
          </div>
          <div className="text-right">
            <p className={`font-semibold ${getScoreColor(lead.score).split(' ')[0]}`}>{lead.score}/100</p>
            <p className="text-gray-500">Score</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-gray-900">{new Date(lead.nextFollowUp).toLocaleDateString('en-IN')}</p>
            <p className="text-gray-500">Follow-up</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setSelectedLead(lead)}
            className="px-3 py-1 bg-blue-50 text-blue-600 rounded text-sm font-medium hover:bg-blue-100"
          >
            View
          </button>
          <button 
            onClick={() => {
              setSelectedLead(lead);
              setShowAddLead(true);
            }}
            className="px-3 py-1 bg-green-50 text-green-600 rounded text-sm font-medium hover:bg-green-100"
          >
            Edit
          </button>
          <button 
            onClick={() => deleteLead(lead.id)}
            className="px-3 py-1 bg-red-50 text-red-600 rounded text-sm font-medium hover:bg-red-100"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );

  // Lead Detail Modal Component
  const LeadDetailModal = ({ lead, onClose, onEdit }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Lead Details - {lead.name}</h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                onEdit(lead);
                onClose();
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
            >
              Edit Lead
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-xl"
            >
              ✕
            </button>
          </div>
        </div>
        <div className="p-6 space-y-6">
          {/* Lead Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Lead Score</p>
              <p className="text-2xl font-bold text-blue-600">{lead.score}/100</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-gray-600">Estimated Value</p>
              <p className="text-2xl font-bold text-green-600">{formatIndianCurrency(lead.estimatedValue)}</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-gray-600">Days in Pipeline</p>
              <p className="text-2xl font-bold text-purple-600">{calculateDaysInStage(lead.createdDate)}</p>
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <p className="text-sm text-gray-900">{lead.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                <p className="text-sm text-gray-900">{lead.company}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <p className="text-sm text-gray-900">{lead.phone}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <p className="text-sm text-gray-900">{lead.email}</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <p className="text-sm text-gray-900">{lead.address}</p>
              </div>
            </div>
          </div>

          {/* Business Information */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Business Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                <p className="text-sm text-gray-900">{lead.businessType}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Years</label>
                <p className="text-sm text-gray-900">{lead.businessYears} years</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Turnover</label>
                <p className="text-sm text-gray-900">{formatIndianCurrency(lead.monthlyTurnover)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                <p className="text-sm text-gray-900">{lead.gstNumber || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Credit Requirement</label>
                <p className="text-sm text-gray-900">{formatIndianCurrency(lead.creditRequirement)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Preference</label>
                <p className="text-sm text-gray-900">{lead.paymentPreference}</p>
              </div>
            </div>
          </div>

          {/* Requirements & Pain Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Pain Points</h4>
              <div className="space-y-2">
                {lead.painPoints.map((point, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <span className="text-sm text-gray-900">{point}</span>
                  </div>
                ))}
                {lead.painPoints.length === 0 && (
                  <p className="text-sm text-gray-500">No pain points recorded</p>
                )}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Requirements</h4>
              <div className="space-y-2">
                {lead.requirements.map((req, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-900">{req}</span>
                  </div>
                ))}
                {lead.requirements.length === 0 && (
                  <p className="text-sm text-gray-500">No requirements recorded</p>
                )}
              </div>
            </div>
          </div>

          {/* Products & Brands */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Product Interests</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Product Categories</label>
                <div className="flex flex-wrap gap-2">
                  {lead.products.map((product, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {product}
                    </span>
                  ))}
                  {lead.products.length === 0 && (
                    <p className="text-sm text-gray-500">No products specified</p>
                  )}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Brands</label>
                <div className="flex flex-wrap gap-2">
                  {lead.preferredBrands.map((brand, index) => (
                    <span key={index} className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                      {brand}
                    </span>
                  ))}
                  {lead.preferredBrands.length === 0 && (
                    <p className="text-sm text-gray-500">No brands specified</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Add New Interaction */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Log New Interaction</h4>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Interaction Type</label>
                  <select
                    value={newInteraction.type}
                    onChange={(e) => setNewInteraction({...newInteraction, type: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {interactionTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                  <input
                    type="text"
                    placeholder="e.g., 15 mins"
                    value={newInteraction.duration}
                    onChange={(e) => setNewInteraction({...newInteraction, duration: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
                <textarea
                  placeholder="Describe the interaction..."
                  value={newInteraction.summary}
                  onChange={(e) => setNewInteraction({...newInteraction, summary: e.target.value})}
                  rows="3"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">Next Action</label>
                <input
                  type="text"
                  placeholder="What's the next step?"
                  value={newInteraction.nextAction}
                  onChange={(e) => setNewInteraction({...newInteraction, nextAction: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={() => addInteraction(lead.id, newInteraction)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Log Interaction
              </button>
            </div>
          </div>

          {/* Interactions Timeline */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 mb-4">Interaction History</h4>
            <div className="space-y-4">
              {lead.interactions.map((interaction) => (
                <div key={interaction.id} className="border-l-4 border-blue-500 pl-4 py-2">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-medium text-gray-900">{interaction.type}</h5>
                    <span className="text-sm text-gray-500">{new Date(interaction.date).toLocaleDateString('en-IN')}</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-1">{interaction.summary}</p>
                  <div className="flex items-center justify-between text-sm">
                    <p className="font-medium text-blue-600">Next: {interaction.nextAction}</p>
                    <p className="text-gray-500">By: {interaction.agent} • {interaction.duration}</p>
                  </div>
                </div>
              ))}
              {lead.interactions.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No interactions recorded yet</p>
              )}
            </div>
          </div>

          {/* Notes */}
          {lead.notes && (
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Notes</h4>
              <p className="text-sm text-gray-900 bg-gray-50 p-4 rounded-lg">{lead.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Leads Management</h1>
              <p className="text-gray-600">Convert prospects into customers for Indian retail businesses</p>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={backupData}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Save className="h-4 w-4" />
                <span>Backup</span>
              </button>
              <input
                type="file"
                accept=".json"
                onChange={restoreData}
                id="restore-file"
                className="hidden"
              />
              <label 
                htmlFor="restore-file"
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>Restore</span>
              </label>
              <button 
                onClick={exportLeads}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
              <button 
                onClick={() => setShowImportModal(true)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Upload className="h-4 w-4" />
                <span>Import</span>
              </button>
              <button
                onClick={() => setShowAddLead(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <PlusCircle className="h-4 w-4" />
                <span>Add Lead</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {/* Total Leads Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Total Leads</p>
                <h3 className="text-2xl font-bold text-gray-800">{totalLeads}</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">Active: {hotLeads + warmLeads}</span>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          {/* Pipeline Value Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Pipeline Value</p>
                <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(totalValue)}</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">Potential Revenue</span>
                </div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <IndianRupee className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          {/* Avg Lead Score Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Avg Lead Score</p>
                <h3 className="text-2xl font-bold text-gray-800">{avgScore}/100</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">Quality Rating</span>
                </div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <Target className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          {/* Conversion Rate Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Conversion Rate</p>
                <h3 className="text-2xl font-bold text-gray-800">{conversionRate}%</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">This Month</span>
                </div>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg">
                <TrendingUp className="w-5 h-5 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Smartphone className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">UPI Users</p>
                <p className="text-lg font-semibold">{leads.filter(lead => lead.paymentPreference === 'UPI').length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <Gift className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Credit Required</p>
                <p className="text-lg font-semibold">{leads.filter(lead => lead.creditRequirement > 0).length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Hot Leads</p>
                <p className="text-lg font-semibold">{hotLeads}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bulk Actions Bar */}
        {bulkSelected.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-blue-800 font-medium">{bulkSelected.length} leads selected</span>
                <div className="flex items-center space-x-2">
                  <select
                    onChange={(e) => bulkUpdateStage(e.target.value)}
                    className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Update Stage</option>
                    {stages.filter(stage => stage !== 'All').map(stage => (
                      <option key={stage} value={stage}>{stage}</option>
                    ))}
                  </select>
                  <select
                    onChange={(e) => bulkUpdatePriority(e.target.value)}
                    className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Update Priority</option>
                    {priorities.filter(priority => priority !== 'All').map(priority => (
                      <option key={priority} value={priority}>{priority}</option>
                    ))}
                  </select>
                  <select
                    onChange={(e) => bulkUpdateStatus(e.target.value)}
                    className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Update Status</option>
                    {statuses.filter(status => status !== 'All').map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  <button 
                    onClick={() => deleteLeads(bulkSelected)}
                    className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm hover:bg-red-700"
                  >
                    Delete Selected
                  </button>
                </div>
              </div>
              <button
                onClick={() => setBulkSelected([])}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                Clear Selection
              </button>
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  placeholder="Search leads by name, company, phone, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full lg:w-80"
                />
              </div>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                <select
                  value={filterStage}
                  onChange={(e) => setFilterStage(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="All">All Stages</option>
                  {stages.filter(stage => stage !== 'All').map(stage => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>

                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="All">All Priorities</option>
                  {priorities.filter(priority => priority !== 'All').map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>

                <select
                  value={filterBusinessType}
                  onChange={(e) => setFilterBusinessType(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="All">All Business Types</option>
                  {businessTypes.filter(type => type !== 'All').map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="All">All Status</option>
                  {statuses.filter(status => status !== 'All').map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <p className="text-sm text-gray-600">
              Showing {sortedLeads.length} of {leads.length} leads
            </p>
            {bulkSelected.length > 0 && (
              <p className="text-sm text-blue-600 font-medium">
                {bulkSelected.length} selected
              </p>
            )}
          </div>
        </div>

        {/* Leads Display */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Leads ({sortedLeads.length})</h3>
            {sortedLeads.length > 0 && (
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={bulkSelected.length === sortedLeads.length && sortedLeads.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-600">Select All</span>
              </div>
            )}
          </div>

          {sortedLeads.length === 0 ? (
            <div className="text-center py-12">
              <Target className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No leads found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
              <button 
                onClick={() => setShowAddLead(true)}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Your First Lead
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedLeads.map((lead) => (
                <LeadCard key={lead.id} lead={lead} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {sortedLeads.map((lead) => (
                <LeadListItem key={lead.id} lead={lead} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showAddLead && (
        <LeadForm
          lead={selectedLead}
          onSave={(data) => {
            if (selectedLead) {
              updateLead(selectedLead.id, data);
            } else {
              addLead(data);
            }
            setShowAddLead(false);
            setSelectedLead(null);
          }}
          onCancel={() => {
            setShowAddLead(false);
            setSelectedLead(null);
          }}
        />
      )}

      {selectedLead && !showAddLead && (
        <LeadDetailModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onEdit={(lead) => {
            setSelectedLead(lead);
            setShowAddLead(true);
          }}
        />
      )}

      {/* Import Modal */}
      {showImportModal && <ImportModal />}
    </div>
  );
};

export default IndianRetailLeadsManagement;