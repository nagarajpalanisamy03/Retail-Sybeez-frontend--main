import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  IndianRupee, 
  Target, 
  Calendar,
  Users,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Store,
  Package,
  Truck,
  CreditCard,
  Smartphone,
  MessageSquare,
  Phone,
  Mail,
  MapPin,
  Building,
  FileText,
  Star,
  Activity,
  Filter,
  Download,
  Upload,
  Eye,
  Edit,
  MoreVertical,
  Plus,
  Search,
  Gift,
  Percent,
  Home,
  Building2,
  ShoppingCart,
  User,
  PhoneCall,
  Video,
  Send,
  FileText as FileTextIcon,
  Trash2,
  Share2,
  Copy,
  RefreshCw,
  Zap,
  Crown,
  Award,
  UserCheck,
  Bell,
  PieChart,
  ChevronDown,
  ChevronUp,
  Play,
  Pause,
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
        return parsed || initialValue;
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

// Initial empty state
const initialPipelineStages = [
  {
    name: 'Prospecting',
    deals: 0,
    value: 0,
    color: 'bg-blue-500',
    textColor: 'text-blue-600',
    description: 'Identifying potential retail customers'
  },
  {
    name: 'Initial Contact',
    deals: 0,
    value: 0,
    color: 'bg-indigo-500',
    textColor: 'text-indigo-600',
    description: 'First outreach and introduction'
  },
  {
    name: 'Needs Assessment',
    deals: 0,
    value: 0,
    color: 'bg-yellow-500',
    textColor: 'text-yellow-600',
    description: 'Understanding business requirements'
  },
  {
    name: 'Proposal Sent',
    deals: 0,
    value: 0,
    color: 'bg-purple-500',
    textColor: 'text-purple-600',
    description: 'Customized proposals submitted'
  },
  {
    name: 'Negotiation',
    deals: 0,
    value: 0,
    color: 'bg-orange-500',
    textColor: 'text-orange-600',
    description: 'Price and terms discussion'
  },
  {
    name: 'Agreement',
    deals: 0,
    value: 0,
    color: 'bg-green-500',
    textColor: 'text-green-600',
    description: 'Final agreement and onboarding'
  }
];

const IndianRetailSalesPipeline = () => {
  const [selectedPeriod, setSelectedPeriod] = useLocalStorage('selectedPeriod', 'This Month');
  const [selectedView, setSelectedView] = useLocalStorage('selectedView', 'pipeline');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStage, setFilterStage] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterBusinessType, setFilterBusinessType] = useState('All');
  const [showImportModal, setShowImportModal] = useState(false);
  
  // Main data states with localStorage persistence
  const [dealsByStage, setDealsByStage] = useLocalStorage('dealsByStage', {
    'Prospecting': [],
    'Initial Contact': [],
    'Needs Assessment': [],
    'Proposal Sent': [],
    'Negotiation': [],
    'Agreement': []
  });
  
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [showAddDeal, setShowAddDeal] = useState(false);
  const [expandedDeal, setExpandedDeal] = useState(null);
  const [editingDeal, setEditingDeal] = useState(null);
  const [newActivity, setNewActivity] = useState({
    type: 'Phone Call',
    summary: '',
    nextAction: '',
    duration: ''
  });

  // Enhanced export functionality
  const exportPipeline = () => {
    try {
      const dataStr = JSON.stringify(dealsByStage, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `pipeline-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      alert('Pipeline data exported successfully!');
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    }
  };

  // Enhanced import functionality
  const importPipeline = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        if (typeof importedData === 'object' && importedData !== null) {
          // Merge with existing data
          const updatedDealsByStage = { ...dealsByStage };
          let importedCount = 0;

          Object.keys(importedData).forEach(stage => {
            if (Array.isArray(importedData[stage])) {
              const existingIds = new Set(updatedDealsByStage[stage]?.map(deal => deal.id) || []);
              const newDeals = importedData[stage].filter(deal => !existingIds.has(deal.id));
              
              if (newDeals.length > 0) {
                updatedDealsByStage[stage] = [...(updatedDealsByStage[stage] || []), ...newDeals];
                importedCount += newDeals.length;
              }
            }
          });

          setDealsByStage(updatedDealsByStage);
          setShowImportModal(false);
          alert(`Successfully imported ${importedCount} deals!`);
        } else {
          alert('Invalid file format. Please upload a valid JSON file.');
        }
      } catch (error) {
        console.error('Import failed:', error);
        alert('Failed to import pipeline data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  // Backup functionality
  const backupData = () => {
    const backup = {
      dealsByStage: dealsByStage,
      timestamp: new Date().toISOString(),
      version: '1.0'
    };
    
    const dataStr = JSON.stringify(backup, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pipeline-backup-${new Date().toISOString().split('T')[0]}.json`;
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
        
        if (backup.dealsByStage && typeof backup.dealsByStage === 'object') {
          if (window.confirm('This will replace all current pipeline data. Are you sure?')) {
            setDealsByStage(backup.dealsByStage);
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

  // Calculate pipeline stages based on actual deals
  const pipelineStages = initialPipelineStages.map(stage => {
    const stageDeals = dealsByStage[stage.name] || [];
    return {
      ...stage,
      deals: stageDeals.length,
      value: stageDeals.reduce((sum, deal) => sum + (deal.value || 0), 0)
    };
  });

  // CRUD Operations
  const createDeal = (dealData) => {
    const newDeal = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...dealData,
      activities: [],
      documents: []
    };

    const updatedDealsByStage = {
      ...dealsByStage,
      [dealData.stage]: [...(dealsByStage[dealData.stage] || []), newDeal]
    };

    setDealsByStage(updatedDealsByStage);
    setShowAddDeal(false);
  };

  const updateDeal = (dealId, updatedData) => {
    const updatedDealsByStage = { ...dealsByStage };
    
    Object.keys(updatedDealsByStage).forEach(stage => {
      updatedDealsByStage[stage] = updatedDealsByStage[stage].map(deal =>
        deal.id === dealId ? { ...deal, ...updatedData } : deal
      );
    });

    setDealsByStage(updatedDealsByStage);
    setEditingDeal(null);
    setSelectedDeal(prev => prev && prev.id === dealId ? { ...prev, ...updatedData } : prev);
  };

  const deleteDeal = (dealId) => {
    const updatedDealsByStage = { ...dealsByStage };
    
    Object.keys(updatedDealsByStage).forEach(stage => {
      updatedDealsByStage[stage] = updatedDealsByStage[stage].filter(deal => deal.id !== dealId);
    });

    setDealsByStage(updatedDealsByStage);
    setSelectedDeal(null);
    setEditingDeal(null);
  };

  const updateDealStage = (dealId, newStage) => {
    let movedDeal = null;
    const updatedDealsByStage = { ...dealsByStage };

    // Remove from current stage
    Object.keys(updatedDealsByStage).forEach(stage => {
      updatedDealsByStage[stage] = updatedDealsByStage[stage].filter(deal => {
        if (deal.id === dealId) {
          movedDeal = deal;
          return false;
        }
        return true;
      });
    });

    // Add to new stage
    if (movedDeal && updatedDealsByStage[newStage]) {
      updatedDealsByStage[newStage].push(movedDeal);
    }

    setDealsByStage(updatedDealsByStage);
  };

  const addActivity = (dealId, activity) => {
    const newActivityWithId = {
      ...activity,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      agent: 'Current User',
      status: 'completed'
    };

    const updatedDealsByStage = { ...dealsByStage };
    
    Object.keys(updatedDealsByStage).forEach(stage => {
      updatedDealsByStage[stage] = updatedDealsByStage[stage].map(deal => 
        deal.id === dealId ? { 
          ...deal, 
          activities: [newActivityWithId, ...deal.activities],
          lastActivity: new Date().toISOString().split('T')[0]
        } : deal
      );
    });

    setDealsByStage(updatedDealsByStage);
    setNewActivity({
      type: 'Phone Call',
      summary: '',
      nextAction: '',
      duration: ''
    });
  };

  // Utility functions
  const getAllDeals = () => {
    return Object.values(dealsByStage).flat();
  };

  const filteredDeals = getAllDeals().filter(deal => {
    if (!deal || !deal.customer) return false;
    
    const matchesSearch = 
      deal.customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.customer.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      deal.customer.phone?.includes(searchTerm) ||
      deal.title?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStage = filterStage === 'All' || 
      Object.keys(dealsByStage).find(stage => 
        dealsByStage[stage].some(d => d.id === deal.id)
      ) === filterStage;

    const matchesPriority = filterPriority === 'All' || deal.priority === filterPriority;
    const matchesBusinessType = filterBusinessType === 'All' || deal.customer.businessType === filterBusinessType;

    return matchesSearch && matchesStage && matchesPriority && matchesBusinessType;
  });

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
      'On Track': 'bg-green-100 text-green-800',
      'At Risk': 'bg-yellow-100 text-yellow-800',
      'Hot': 'bg-red-100 text-red-800',
      'Closing': 'bg-purple-100 text-purple-800',
      'Delayed': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      'High': 'bg-red-100 text-red-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'Low': 'bg-green-100 text-green-800'
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const getSegmentColor = (segment) => {
    const colors = {
      'Premium': 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
      'Enterprise': 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      'SMB': 'bg-blue-100 text-blue-800',
      'Micro': 'bg-green-100 text-green-800'
    };
    return colors[segment] || 'bg-gray-100 text-gray-800';
  };

  // Import Modal Component
  const ImportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Import Pipeline Data</h3>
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
              Upload a JSON file containing pipeline data. You can export your current pipeline first to see the format.
            </p>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select JSON File
            </label>
            <input
              type="file"
              accept=".json"
              onChange={importPipeline}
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
              onClick={exportPipeline}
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

  // Standalone Components
  const DealCard = ({ deal }) => (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
            {deal.customer?.name?.split(' ').map(n => n[0]).join('') || 'C'}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 text-sm">{deal.title}</h4>
            <p className="text-xs text-gray-500">{deal.customer?.company || 'No company'}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSegmentColor(deal.customer?.segment)}`}>
                {deal.customer?.segment || 'SMB'}
              </span>
              <span className="text-xs text-gray-500">{deal.customer?.businessType || 'Retail'}</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <button className="text-gray-400 hover:text-gray-600">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(deal.status)}`}>
          {deal.status || 'On Track'}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(deal.priority)}`}>
          {deal.priority || 'Medium'}
        </span>
        <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
          {deal.probability || 0}% Probability
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Deal Value:</span>
          <span className="font-semibold text-green-600">{formatIndianCurrency(deal.value)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Expected Close:</span>
          <span className={`font-semibold ${
            new Date(deal.closeDate) < new Date() ? 'text-red-600' : 'text-blue-600'
          }`}>
            {deal.closeDate ? new Date(deal.closeDate).toLocaleDateString('en-IN') : 'Not set'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Owner:</span>
          <span className="font-semibold text-purple-600">{deal.owner || 'Unassigned'}</span>
        </div>
      </div>

      <div className="text-xs text-gray-500 mb-3">
        <div className="flex items-center space-x-1 mb-1">
          <MapPin className="h-3 w-3" />
          <span>{deal.customer?.location || 'Location not set'}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="h-3 w-3" />
          <span>Last activity: {deal.lastActivity ? new Date(deal.lastActivity).toLocaleDateString('en-IN') : 'No activity'}</span>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button 
          onClick={() => setSelectedDeal(deal)}
          className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded text-xs font-medium hover:bg-blue-100 transition-colors"
        >
          View Details
        </button>
        <button 
          onClick={() => setEditingDeal(deal)}
          className="px-2 py-2 bg-yellow-50 text-yellow-600 rounded hover:bg-yellow-100 transition-colors"
        >
          <Edit className="h-3 w-3" />
        </button>
        <button 
          onClick={() => deleteDeal(deal.id)}
          className="px-2 py-2 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>

      {expandedDeal === deal.id && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Quick Actions</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Current Stage:</span>
                  <select
                    value={Object.keys(dealsByStage).find(stage => 
                      dealsByStage[stage].some(d => d.id === deal.id)
                    )}
                    onChange={(e) => updateDealStage(deal.id, e.target.value)}
                    className="text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {Object.keys(dealsByStage).map(stage => (
                      <option key={stage} value={stage}>{stage}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700 transition-colors">
                <Phone className="h-3 w-3 inline mr-1" />
                Call
              </button>
              <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded text-xs font-medium hover:bg-blue-700 transition-colors">
                <MessageSquare className="h-3 w-3 inline mr-1" />
                Message
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setExpandedDeal(expandedDeal === deal.id ? null : deal.id)}
        className="w-full mt-3 py-2 text-center text-blue-600 hover:text-blue-700 text-sm font-medium"
      >
        {expandedDeal === deal.id ? (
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
  );

  const PipelineView = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search deals by customer, company, or location..."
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
                {Object.keys(dealsByStage).map(stage => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>

              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

              <select
                value={filterBusinessType}
                onChange={(e) => setFilterBusinessType(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Business Types</option>
                <option value="General Store">General Store</option>
                <option value="Super Market">Super Market</option>
                <option value="Kirana Store">Kirana Store</option>
                <option value="Electronics Store">Electronics Store</option>
              </select>
            </div>
          </div> 
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowAddDeal(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} />
              <span>Add Deal</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {pipelineStages.map((stage, index) => (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-3 h-3 rounded-full ${stage.color}`}></div>
              <span className="text-sm font-medium text-gray-600">{stage.deals} deals</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-1 text-sm">{stage.name}</h3>
            <p className="text-xs text-gray-500 mb-3">{stage.description}</p>
            <div className="space-y-1">
              <p className={`text-lg font-bold ${stage.textColor}`}>
                {formatIndianCurrency(stage.value)}
              </p>
              <p className="text-xs text-gray-500">
                Avg: {formatIndianCurrency(stage.deals > 0 ? stage.value / stage.deals : 0)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">All Deals ({filteredDeals.length})</h3>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Latest</option>
              <option>Value (High to Low)</option>
              <option>Probability</option>
              <option>Close Date</option>
            </select>
          </div>
        </div>

        {filteredDeals.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No deals found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
            <button 
              onClick={() => setShowAddDeal(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Deal
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const MetricsView = () => {
    const allDeals = getAllDeals();
    const totalPipelineValue = allDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);
    const avgDealSize = allDeals.length > 0 ? totalPipelineValue / allDeals.length : 0;
    const weightedPipelineValue = allDeals.reduce((sum, deal) => sum + ((deal.value || 0) * (deal.probability || 0) / 100), 0);
    
    const uniqueCustomers = [...new Set(allDeals.map(deal => deal.customer?.name).filter(Boolean))];
    const customerSegments = {
      'Premium': allDeals.filter(deal => deal.customer?.segment === 'Premium'),
      'Enterprise': allDeals.filter(deal => deal.customer?.segment === 'Enterprise'),
      'SMB': allDeals.filter(deal => deal.customer?.segment === 'SMB'),
      'Micro': allDeals.filter(deal => deal.customer?.segment === 'Micro')
    };

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Total Pipeline</p>
                <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(totalPipelineValue)}</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">{allDeals.length} deals</span>
                </div>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <IndianRupee className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Weighted Pipeline</p>
                <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(weightedPipelineValue)}</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">Probability adjusted</span>
                </div>
              </div>
              <div className="bg-green-50 p-3 rounded-lg">
                <Target className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Unique Customers</p>
                <h3 className="text-2xl font-bold text-gray-800">{uniqueCustomers.length}</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">In pipeline</span>
                </div>
              </div>
              <div className="bg-purple-50 p-3 rounded-lg">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">Avg Deal Size</p>
                <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(avgDealSize)}</h3>
                <div className="flex items-center mt-2">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-2"></div>
                  <span className="text-xs text-gray-500">Per opportunity</span>
                </div>
              </div>
              <div className="bg-orange-50 p-3 rounded-lg">
                <BarChart3 className="w-5 h-5 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Customer Segmentation Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(customerSegments).map(([segment, deals]) => (
              <div key={segment} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSegmentColor(segment)}`}>
                    {segment}
                  </span>
                  <span className="text-sm text-gray-600">{deals.length} deals</span>
                </div>
                <div className="space-y-2">
                  <div className="text-lg font-bold text-gray-900">
                    {formatIndianCurrency(deals.reduce((sum, deal) => sum + (deal.value || 0), 0))}
                  </div>
                  <div className="text-sm text-gray-500">
                    Avg: {formatIndianCurrency(deals.length > 0 ? deals.reduce((sum, deal) => sum + (deal.value || 0), 0) / deals.length : 0)}
                  </div>
                  <div className="text-xs text-gray-400">
                    {allDeals.length > 0 ? ((deals.length / allDeals.length) * 100).toFixed(1) : 0}% of pipeline
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Add/Edit Deal Modal Component
  const DealFormModal = ({ deal, onSave, onClose }) => {
    const [formData, setFormData] = useState(deal || {
      title: '',
      stage: 'Prospecting',
      value: 0,
      probability: 25,
      closeDate: '',
      owner: '',
      status: 'On Track',
      priority: 'Medium',
      source: '',
      products: [],
      customer: {
        name: '',
        company: '',
        businessType: 'General Store',
        location: '',
        phone: '',
        email: '',
        segment: 'SMB',
        monthlyTurnover: 0,
        businessYears: 0,
        requirements: [],
        painPoints: []
      }
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const handleCustomerChange = (field, value) => {
      setFormData(prev => ({
        ...prev,
        customer: {
          ...prev.customer,
          [field]: value
        }
      }));
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {deal ? 'Edit Deal' : 'Add New Deal'}
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deal Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Kumar General Store Expansion"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Pipeline Stage</label>
                <select
                  value={formData.stage}
                  onChange={(e) => setFormData({...formData, stage: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {Object.keys(dealsByStage).map(stage => (
                    <option key={stage} value={stage}>{stage}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deal Value (₹)</label>
                <input
                  type="number"
                  required
                  value={formData.value}
                  onChange={(e) => setFormData({...formData, value: parseInt(e.target.value) || 0})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Probability (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.probability}
                  onChange={(e) => setFormData({...formData, probability: parseInt(e.target.value) || 0})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Expected Close Date</label>
                <input
                  type="date"
                  value={formData.closeDate}
                  onChange={(e) => setFormData({...formData, closeDate: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Deal Owner</label>
                <input
                  type="text"
                  value={formData.owner}
                  onChange={(e) => setFormData({...formData, owner: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Rahul Sharma"
                />
              </div>
            </div>

            <div className="border-t pt-6">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Customer Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Customer Name</label>
                  <input
                    type="text"
                    required
                    value={formData.customer.name}
                    onChange={(e) => handleCustomerChange('name', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Company Name</label>
                  <input
                    type="text"
                    value={formData.customer.company}
                    onChange={(e) => handleCustomerChange('company', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Business Type</label>
                  <select
                    value={formData.customer.businessType}
                    onChange={(e) => handleCustomerChange('businessType', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="General Store">General Store</option>
                    <option value="Super Market">Super Market</option>
                    <option value="Kirana Store">Kirana Store</option>
                    <option value="Electronics Store">Electronics Store</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Customer Segment</label>
                  <select
                    value={formData.customer.segment}
                    onChange={(e) => handleCustomerChange('segment', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="SMB">SMB</option>
                    <option value="Premium">Premium</option>
                    <option value="Enterprise">Enterprise</option>
                    <option value="Micro">Micro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.customer.phone}
                    onChange={(e) => handleCustomerChange('phone', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.customer.email}
                    onChange={(e) => handleCustomerChange('email', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    value={formData.customer.location}
                    onChange={(e) => handleCustomerChange('location', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Connaught Place, Delhi"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {deal ? 'Update Deal' : 'Create Deal'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Sales Pipeline</h1>
            <p className="text-gray-600">Track deals from prospect to customer across Indian retail segments</p>
          </div>
          <div className="flex items-center space-x-4">
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
            >
              <option value="This Week">This Week</option>
              <option value="This Month">This Month</option>
              <option value="This Quarter">This Quarter</option>
              <option value="This Year">This Year</option>
            </select>
            
            <div className="flex items-center space-x-2">
              <button 
                onClick={backupData}
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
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
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>Restore</span>
              </label>
              <button 
                onClick={exportPipeline}
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Export</span>
              </button>
              <button 
                onClick={() => setShowImportModal(true)}
                className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Upload className="h-4 w-4" />
                <span>Import</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-4 flex space-x-8 border-b border-gray-200">
          <button
            onClick={() => setSelectedView('pipeline')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedView === 'pipeline' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pipeline View
          </button>
          <button
            onClick={() => setSelectedView('metrics')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              selectedView === 'metrics' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Metrics & Analytics
          </button>
        </div>
      </div>

      {/* Main Content */}
      {selectedView === 'pipeline' && <PipelineView />}
      {selectedView === 'metrics' && <MetricsView />}

      {/* Add Deal Modal */}
      {showAddDeal && (
        <DealFormModal
          onSave={createDeal}
          onClose={() => setShowAddDeal(false)}
        />
      )}

      {/* Edit Deal Modal */}
      {editingDeal && (
        <DealFormModal
          deal={editingDeal}
          onSave={(updatedData) => updateDeal(editingDeal.id, updatedData)}
          onClose={() => setEditingDeal(null)}
        />
      )}

      {/* Import Modal */}
      {showImportModal && <ImportModal />}

      {/* Deal Detail Modal */}
      {selectedDeal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-semibold">Deal Details - {selectedDeal.title}</h3>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setEditingDeal(selectedDeal)}
                  className="px-3 py-1 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteDeal(selectedDeal.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  Delete
                </button>
                <button
                  onClick={() => setSelectedDeal(null)}
                  className="text-gray-400 hover:text-gray-600 text-xl"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-6 space-y-6">
              {/* Customer Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Customer Segment</p>
                  <p className="text-lg font-bold text-blue-600">{selectedDeal.customer?.segment || 'SMB'}</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Monthly Turnover</p>
                  <p className="text-lg font-bold text-green-600">
                    {formatIndianCurrency(selectedDeal.customer?.monthlyTurnover || 0)}
                  </p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm text-gray-600">Business Experience</p>
                  <p className="text-lg font-bold text-purple-600">{selectedDeal.customer?.businessYears || 0} years</p>
                </div>
              </div>

              {/* Customer Information */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Customer Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                    <p className="text-sm text-gray-900">{selectedDeal.customer?.name || 'Not specified'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                    <p className="text-sm text-gray-900">{selectedDeal.customer?.company || 'Not specified'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <p className="text-sm text-gray-900">{selectedDeal.customer?.phone || 'Not specified'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <p className="text-sm text-gray-900">{selectedDeal.customer?.email || 'Not specified'}</p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <p className="text-sm text-gray-900">{selectedDeal.customer?.location || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Deal Information */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Deal Information</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-gray-600">Deal Value</p>
                    <p className="text-lg font-semibold text-green-600">{formatIndianCurrency(selectedDeal.value)}</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Probability</p>
                    <p className="text-lg font-semibold text-blue-600">{selectedDeal.probability || 0}%</p>
                  </div>
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-gray-600">Expected Close</p>
                    <p className="text-lg font-semibold text-yellow-600">
                      {selectedDeal.closeDate ? new Date(selectedDeal.closeDate).toLocaleDateString('en-IN') : 'Not set'}
                    </p>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-gray-600">Deal Owner</p>
                    <p className="text-lg font-semibold text-purple-600">{selectedDeal.owner || 'Unassigned'}</p>
                  </div>
                </div>
              </div>

              {/* Add New Activity */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Log New Activity</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Activity Type</label>
                      <select
                        value={newActivity.type}
                        onChange={(e) => setNewActivity({...newActivity, type: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="Phone Call">Phone Call</option>
                        <option value="WhatsApp">WhatsApp</option>
                        <option value="Email">Email</option>
                        <option value="Meeting">Meeting</option>
                        <option value="Store Visit">Store Visit</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                      <input
                        type="text"
                        placeholder="e.g., 15 mins"
                        value={newActivity.duration}
                        onChange={(e) => setNewActivity({...newActivity, duration: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
                    <textarea
                      placeholder="Describe the activity..."
                      value={newActivity.summary}
                      onChange={(e) => setNewActivity({...newActivity, summary: e.target.value})}
                      rows="3"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Next Action</label>
                    <input
                      type="text"
                      placeholder="What's the next step?"
                      value={newActivity.nextAction}
                      onChange={(e) => setNewActivity({...newActivity, nextAction: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={() => addActivity(selectedDeal.id, newActivity)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Log Activity
                  </button>
                </div>
              </div>

              {/* Activity Timeline */}
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Activity Timeline</h4>
                <div className="space-y-4">
                  {selectedDeal.activities?.map((activity) => (
                    <div key={activity.id} className="border-l-4 border-blue-500 pl-4 py-2">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-gray-900">{activity.type}</h5>
                        <span className="text-sm text-gray-500">
                          {activity.date ? new Date(activity.date).toLocaleDateString('en-IN') : 'No date'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-1">{activity.summary}</p>
                      <div className="flex items-center justify-between text-sm">
                        <p className="font-medium text-blue-600">Next: {activity.nextAction}</p>
                        <p className="text-gray-500">By: {activity.agent} • {activity.duration}</p>
                      </div>
                    </div>
                  ))}
                  {(!selectedDeal.activities || selectedDeal.activities.length === 0) && (
                    <p className="text-gray-500 text-center py-4">No activities recorded yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IndianRetailSalesPipeline;