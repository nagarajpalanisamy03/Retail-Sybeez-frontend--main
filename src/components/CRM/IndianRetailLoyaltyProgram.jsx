import React, { useState, useEffect } from 'react';
import { 
  Gift, Star, Users, TrendingUp, IndianRupee, Award, Search, Filter,
  Download, Plus, Eye, Edit, MoreVertical, Crown, Trash2, X, Upload,
  AlertCircle, MessageSquare, Zap, ChevronUp, ChevronDown
} from 'lucide-react';

// Enhanced localStorage hook with synchronization
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      if (item === null) {
        // Initialize with empty array and save it immediately
        window.localStorage.setItem(key, JSON.stringify(initialValue));
        return initialValue;
      }
      const parsed = JSON.parse(item);
      return Array.isArray(parsed) ? parsed : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // Listen for storage events to sync across tabs
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key && e.newValue) {
        try {
          setStoredValue(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error syncing localStorage key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key]);

  return [storedValue, setValue];
};

// Member Detail Modal Component
const MemberDetailModal = ({ member, onClose, onEdit }) => {
  if (!member) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Member Details</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Personal Information</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Name:</span>
                    <span className="font-medium">{member.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{member.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Phone:</span>
                    <span className="font-medium">{member.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Company:</span>
                    <span className="font-medium">{member.company}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Membership Information</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tier:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getTierColor(member.membershipTier)}`}>
                      {member.membershipTier}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Member Since:</span>
                    <span className="font-medium">{new Date(member.joinDate).toLocaleDateString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Points Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Points:</span>
                    <span className="font-bold text-yellow-600">{member.totalPoints || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lifetime Points:</span>
                    <span className="font-medium">{member.lifetimePoints || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Points Expiring:</span>
                    <span className="font-medium text-red-600">{member.pointsExpiring || 0}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Purchase History</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Orders:</span>
                    <span className="font-medium">{member.totalOrders || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Purchases:</span>
                    <span className="font-medium">{formatIndianCurrency(member.totalPurchases || 0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Average Order Value:</span>
                    <span className="font-medium">{formatIndianCurrency(member.averageOrderValue || 0)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tier Progress */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-gray-900">Progress to {member.tierProgress?.nextTier}</h4>
              <span className="font-medium">{member.tierProgress?.progress || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
                style={{width: `${member.tierProgress?.progress || 0}%`}}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>{member.tierProgress?.current || 0} pts</span>
              <span>{member.tierProgress?.required || 0} pts needed</span>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-6">
            <h4 className="font-semibold text-gray-900 mb-3">Recent Activity</h4>
            <div className="space-y-2">
              {(member.recentActivity || []).slice(0, 5).map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      activity.type === 'earned' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                    }`}>
                      {activity.type === 'earned' ? <TrendingUp className="h-4 w-4" /> : <Gift className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.description}</p>
                      <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString('en-IN')}</p>
                    </div>
                  </div>
                  <span className={`font-semibold ${
                    activity.type === 'earned' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {activity.points > 0 ? '+' : ''}{activity.points} pts
                  </span>
                </div>
              ))}
              {(!member.recentActivity || member.recentActivity.length === 0) && (
                <p className="text-center text-gray-500 py-4">No recent activity</p>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            Close
          </button>
          <button
            onClick={() => onEdit(member)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Edit Member
          </button>
        </div>
      </div>
    </div>
  );
};

// Helper functions (defined before the main component)
const getTierColor = (tier) => {
  const colors = {
    'Silver': 'bg-gray-100 text-gray-800',
    'Gold': 'bg-yellow-100 text-yellow-800',
    'Platinum': 'bg-purple-100 text-purple-800',
    'Elite': 'bg-red-100 text-red-800'
  };
  return colors[tier] || 'bg-gray-100 text-gray-800';
};

const getStatusColor = (status) => {
  const colors = {
    'Active': 'bg-green-100 text-green-800',
    'Inactive': 'bg-red-100 text-red-800',
    'Pending': 'bg-yellow-100 text-yellow-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

const formatIndianCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

const IndianRetailLoyaltyProgram = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTier, setFilterTier] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddMember, setShowAddMember] = useState(false);
  const [expandedMember, setExpandedMember] = useState(null);
  const [selectedReward, setSelectedReward] = useState(null);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [showAddReward, setShowAddReward] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [editingReward, setEditingReward] = useState(null);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Initialize with localStorage data
  const [loyaltyMembers, setLoyaltyMembers] = useLocalStorage('loyaltyProgram_members', []);
  const [rewardsCatalog, setRewardsCatalog] = useLocalStorage('loyaltyProgram_rewards', []);

  // Mark data as loaded once component mounts
  useEffect(() => {
    setDataLoaded(true);
    
    // Verify data is properly loaded
    console.log('Loyalty Members:', loyaltyMembers);
    console.log('Rewards Catalog:', rewardsCatalog);
  }, []);

  const loyaltyTiers = [
    {
      name: 'Silver',
      minPoints: 0,
      color: 'bg-gray-400',
      textColor: 'text-gray-600',
      benefits: ['Basic Rewards', '5% Discount', 'Email Support'],
      pointMultiplier: 1,
      annualFee: 0
    },
    {
      name: 'Gold',
      minPoints: 1000,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
      benefits: ['Priority Support', '10% Discount', 'Birthday Offers', 'Free Delivery on orders above ₹5000'],
      pointMultiplier: 1.2,
      annualFee: 0
    },
    {
      name: 'Platinum',
      minPoints: 2500,
      color: 'bg-purple-600',
      textColor: 'text-purple-600',
      benefits: ['VIP Support', '15% Discount', 'Early Access', 'Free Delivery', 'Dedicated Account Manager'],
      pointMultiplier: 1.5,
      annualFee: 0
    },
    {
      name: 'Elite',
      minPoints: 5000,
      color: 'bg-red-600',
      textColor: 'text-red-600',
      benefits: ['Concierge Service', '20% Discount', 'Exclusive Events', 'Customized Offers', 'Priority Allocation'],
      pointMultiplier: 2.0,
      annualFee: 5000
    }
  ];

  // Rest of your component code remains the same...
  // [Include all the other functions and components from your original code]

  // Import/Export Functions
  const exportData = () => {
    const data = {
      loyaltyMembers,
      rewardsCatalog,
      exportDate: new Date().toISOString(),
      version: '1.0'
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `loyalty-program-data-${new Date().toISOString().split('T')[0]}.json`;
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
        
        if (data.loyaltyMembers && data.rewardsCatalog) {
          if (window.confirm('This will replace all existing data. Continue?')) {
            setLoyaltyMembers(data.loyaltyMembers);
            setRewardsCatalog(data.rewardsCatalog);
            setShowImportModal(false);
            alert('Data imported successfully!');
          }
        } else {
          alert('Invalid data format. Please check the file.');
        }
      } catch (error) {
        alert('Error reading file. Please check the file format.');
        console.error('Import error:', error);
      }
    };
    reader.readAsText(file);
  };

  // Filter options
  const tiers = ['All', 'Silver', 'Gold', 'Platinum', 'Elite'];
  const statuses = ['All', 'Active', 'Inactive', 'Pending'];
  const rewardCategories = ['Discount', 'Service', 'Voucher', 'Product', 'Bonus'];
  const rewardStatuses = ['Active', 'Inactive', 'Upcoming'];

  // Filter members based on search and filters
  const filteredMembers = loyaltyMembers.filter(member => {
    if (!member || typeof member !== 'object') return false;
    
    const matchesSearch = 
      member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.phone?.includes(searchTerm) ||
      member.email?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTier = filterTier === 'All' || member.membershipTier === filterTier;
    const matchesStatus = filterStatus === 'All' || member.status === filterStatus;

    return matchesSearch && matchesTier && matchesStatus;
  });

  // Calculate tier statistics
  const tierStats = loyaltyTiers.map(tier => ({
    ...tier,
    members: loyaltyMembers.filter(member => member?.membershipTier === tier.name).length
  }));

  // Calculate metrics with safe defaults
  const totalMembers = loyaltyMembers.length;
  const totalPoints = loyaltyMembers.reduce((sum, m) => sum + (m?.totalPoints || 0), 0);
  const avgRedemptionRate = totalMembers > 0 ? Math.round(loyaltyMembers.reduce((sum, m) => sum + (m?.redemptionRate || 0), 0) / totalMembers) : 0;
  const totalRevenue = loyaltyMembers.reduce((sum, m) => sum + (m?.totalPurchases || 0), 0);
  const expiringPoints = loyaltyMembers.reduce((sum, m) => sum + (m?.pointsExpiring || 0), 0);
  const totalRedemptions = rewardsCatalog.reduce((sum, r) => sum + (r?.redemptionCount || 0), 0);

  // CRUD Operations for Members
  const addMember = (memberData) => {
    const newMember = {
      id: Date.now(),
      joinDate: new Date().toISOString().split('T')[0],
      customerSince: new Date().toISOString().split('T')[0],
      status: 'Active',
      recentActivity: [],
      upcomingExpiry: [],
      benefits: ['Basic Rewards', 'Email Support'],
      totalPoints: 0,
      lifetimePoints: 0,
      pointsExpiring: 0,
      totalPurchases: 0,
      totalOrders: 0,
      averageOrderValue: 0,
      redemptionRate: 0,
      ...memberData,
      tierProgress: {
        current: 0,
        nextTier: memberData.membershipTier === 'Silver' ? 'Gold' : 
                 memberData.membershipTier === 'Gold' ? 'Platinum' : 'Elite',
        required: memberData.membershipTier === 'Silver' ? 1000 : 
                 memberData.membershipTier === 'Gold' ? 2500 : 5000,
        progress: 0
      }
    };
    setLoyaltyMembers(prev => [...prev, newMember]);
  };

  const updateMember = (id, updatedData) => {
    setLoyaltyMembers(prev => 
      prev.map(member => 
        member.id === id ? { ...member, ...updatedData } : member
      )
    );
  };

  const deleteMember = (id) => {
    setLoyaltyMembers(prev => prev.filter(member => member.id !== id));
  };

  const deleteMembers = (ids) => {
    setLoyaltyMembers(prev => prev.filter(member => !ids.includes(member.id)));
    setBulkSelected([]);
  };

  // CRUD Operations for Rewards
  const addReward = (rewardData) => {
    const newReward = {
      id: Date.now(),
      redemptionCount: 0,
      ...rewardData
    };
    setRewardsCatalog(prev => [...prev, newReward]);
  };

  const updateReward = (id, updatedData) => {
    setRewardsCatalog(prev => 
      prev.map(reward => 
        reward.id === id ? { ...reward, ...updatedData } : reward
      )
    );
  };

  const deleteReward = (id) => {
    setRewardsCatalog(prev => prev.filter(reward => reward.id !== id));
  };

  // Bulk operations
  const handleBulkSelect = (memberId) => {
    setBulkSelected(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    );
  };

  const handleSelectAll = () => {
    if (bulkSelected.length === filteredMembers.length) {
      setBulkSelected([]);
    } else {
      setBulkSelected(filteredMembers.map(member => member.id));
    }
  };

  const bulkUpdateTier = (newTier) => {
    setLoyaltyMembers(prev => 
      prev.map(member => 
        bulkSelected.includes(member.id) 
          ? { 
              ...member, 
              membershipTier: newTier,
              tierProgress: {
                ...member.tierProgress,
                nextTier: newTier === 'Silver' ? 'Gold' : 
                         newTier === 'Gold' ? 'Platinum' : 'Elite',
                required: newTier === 'Silver' ? 1000 : 
                         newTier === 'Gold' ? 2500 : 5000
              }
            } 
          : member
      )
    );
    setBulkSelected([]);
  };

  const bulkUpdateStatus = (newStatus) => {
    setLoyaltyMembers(prev => 
      prev.map(member => 
        bulkSelected.includes(member.id) ? { ...member, status: newStatus } : member
      )
    );
    setBulkSelected([]);
  };

  // Import Modal Component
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

  // Export Modal Component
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
            Download all your loyalty program data as a JSON file for backup or transfer.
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

  // Show loading state until data is confirmed loaded
  if (!dataLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading loyalty program data...</p>
        </div>
      </div>
    );
  }

  // Member Card Component
  const MemberCard = ({ member }) => (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
            {member.name?.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{member.name}</h3>
            <p className="text-sm text-gray-500">{member.company}</p>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTierColor(member.membershipTier)}`}>
                {member.membershipTier}
              </span>
              <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(member.status)}`}>
                {member.status}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setEditingMember(editingMember === member.id ? null : member.id);
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
            {editingMember === member.id && (
              <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-32">
                <button
                  onClick={() => {
                    setSelectedMember(member);
                    setEditingMember(null);
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                >
                  <Eye className="h-4 w-4" />
                  <span>View</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedMember(member);
                    setEditingMember(null);
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                >
                  <Edit className="h-4 w-4" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => {
                    deleteMember(member.id);
                    setEditingMember(null);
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
            checked={bulkSelected.includes(member.id)}
            onChange={() => handleBulkSelect(member.id)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center p-3 bg-yellow-50 rounded-lg">
          <div className="flex items-center justify-center mb-1">
            <Star className="h-4 w-4 text-yellow-600 mr-1" />
            <p className="text-lg font-bold text-yellow-600">{member.totalPoints || 0}</p>
          </div>
          <p className="text-xs text-gray-600">Available Points</p>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="flex items-center justify-center mb-1">
            <IndianRupee className="h-4 w-4 text-green-600 mr-1" />
            <p className="text-lg font-bold text-green-600">{formatIndianCurrency(member.totalPurchases || 0)}</p>
          </div>
          <p className="text-xs text-gray-600">Total Purchases</p>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Member Since:</span>
          <span className="font-medium">{new Date(member.joinDate).toLocaleDateString('en-IN')}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Total Orders:</span>
          <span className="font-medium">{member.totalOrders || 0}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Redemption Rate:</span>
          <span className="font-medium text-blue-600">{member.redemptionRate || 0}%</span>
        </div>
      </div>

      {/* Tier Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Progress to {member.tierProgress?.nextTier}</span>
          <span className="font-medium">{member.tierProgress?.progress || 0}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600"
            style={{width: `${member.tierProgress?.progress || 0}%`}}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>{member.tierProgress?.current || 0} pts</span>
          <span>{member.tierProgress?.required || 0} pts</span>
        </div>
      </div>

      {member.pointsExpiring > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
          <div className="flex items-center text-red-800">
            <AlertCircle className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">{member.pointsExpiring} points expiring on {member.expiryDate ? new Date(member.expiryDate).toLocaleDateString('en-IN') : 'N/A'}</span>
          </div>
        </div>
      )}

      <div className="flex space-x-2">
        <button
          onClick={() => setSelectedMember(member)}
          className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors"
        >
          View Details
        </button>
        <button className="px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
          <Gift className="h-4 w-4" />
        </button>
        <button className="px-3 py-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors">
          <MessageSquare className="h-4 w-4" />
        </button>
      </div>

      {/* Expandable Section */}
      {expandedMember === member.id && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Recent Activity</p>
              {(member.recentActivity || []).slice(0, 2).map((activity, index) => (
                <div key={index} className="flex items-center justify-between text-sm p-2 bg-gray-50 rounded">
                  <div>
                    <span className={`font-medium ${activity.type === 'earned' ? 'text-green-600' : 'text-red-600'}`}>
                      {activity.points > 0 ? '+' : ''}{activity.points} pts
                    </span>
                    <p className="text-xs text-gray-500">{activity.description}</p>
                  </div>
                  <span className="text-gray-500 text-xs">{new Date(activity.date).toLocaleDateString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div className="flex space-x-2">
              <select
                value={member.membershipTier}
                onChange={(e) => updateMember(member.id, { membershipTier: e.target.value })}
                className="flex-1 text-sm border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {tiers.filter(tier => tier !== 'All').map(tier => (
                  <option key={tier} value={tier}>{tier}</option>
                ))}
              </select>
              <button 
                onClick={() => updateMember(member.id, { status: member.status === 'Active' ? 'Inactive' : 'Active' })}
                className="px-3 py-1 bg-red-600 text-white rounded text-xs hover:bg-red-700"
              >
                {member.status === 'Active' ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Expand Button */}
      <button
        onClick={() => setExpandedMember(expandedMember === member.id ? null : member.id)}
        className="w-full mt-3 py-2 text-center text-blue-600 hover:text-blue-700 text-sm font-medium"
      >
        {expandedMember === member.id ? (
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

  // Add/Edit Member Form Component
  const MemberForm = ({ member, onSave, onCancel }) => {
    const [formData, setFormData] = useState(member || {
      name: '',
      email: '',
      phone: '',
      company: '',
      businessType: '',
      location: '',
      membershipTier: 'Silver',
      creditLimit: 0
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {member ? 'Edit Member' : 'Add New Member'}
            </h3>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <input
                  type="email"
                  required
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
                <input
                  type="text"
                  value={formData.businessType}
                  onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Membership Tier</label>
                <select
                  value={formData.membershipTier}
                  onChange={(e) => setFormData({...formData, membershipTier: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {tiers.filter(tier => tier !== 'All').map(tier => (
                    <option key={tier} value={tier}>{tier}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Credit Limit (₹)</label>
                <input
                  type="number"
                  value={formData.creditLimit}
                  onChange={(e) => setFormData({...formData, creditLimit: parseInt(e.target.value) || 0})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {member ? 'Update Member' : 'Add Member'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Add/Edit Reward Form Component
  const RewardForm = ({ reward, onSave, onCancel }) => {
    const [formData, setFormData] = useState(reward || {
      name: '',
      points: 0,
      category: 'Discount',
      description: '',
      validity: '30 days',
      stock: 'Unlimited',
      popular: false,
      status: 'Active',
      image: '🎁'
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {reward ? 'Edit Reward' : 'Add New Reward'}
            </h3>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Reward Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Points Required *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.points}
                  onChange={(e) => setFormData({...formData, points: parseInt(e.target.value) || 0})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {rewardCategories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {rewardStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Validity</label>
                <input
                  type="text"
                  value={formData.validity}
                  onChange={(e) => setFormData({...formData, validity: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 30 days"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Stock Type</label>
                <select
                  value={formData.stock}
                  onChange={(e) => setFormData({...formData, stock: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Unlimited">Unlimited</option>
                  <option value="Limited">Limited</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.popular}
                  onChange={(e) => setFormData({...formData, popular: e.target.checked})}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label className="ml-2 text-sm font-medium text-gray-700">Mark as Popular</label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Emoji Icon</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 🎁"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                {reward ? 'Update Reward' : 'Add Reward'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Overview Tab Component
  const OverviewTab = () => (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Members</p>
              <h3 className="text-2xl font-bold text-gray-800">{totalMembers}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Active loyalty members</span>
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Points</p>
              <h3 className="text-2xl font-bold text-gray-800">{totalPoints.toLocaleString()}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">{expiringPoints} expiring soon</span>
              </div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Redemption Rate</p>
              <h3 className="text-2xl font-bold text-gray-800">{avgRedemptionRate}%</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">{totalRedemptions} total redemptions</span>
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Member Revenue</p>
              <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(totalRevenue)}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">From {totalMembers} members</span>
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <IndianRupee className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Loyalty Tiers */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Membership Tiers</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tierStats.map((tier, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${tier.color} rounded-lg`}>
                  {tier.name === 'Silver' && <Award className="h-6 w-6 text-white" />}
                  {tier.name === 'Gold' && <Star className="h-6 w-6 text-white" />}
                  {(tier.name === 'Platinum' || tier.name === 'Elite') && <Crown className="h-6 w-6 text-white" />}
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-gray-900">{tier.members}</span>
                  <p className="text-xs text-gray-500">members</p>
                </div>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{tier.name}</h4>
              <p className="text-sm text-gray-600 mb-4">{tier.minPoints}+ points required</p>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Point Multiplier:</span>
                  <span className="font-semibold">{tier.pointMultiplier}x</span>
                </div>
                {tier.annualFee > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Annual Fee:</span>
                    <span className="font-semibold text-red-600">{formatIndianCurrency(tier.annualFee)}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-700">Benefits:</p>
                {tier.benefits.slice(0, 3).map((benefit, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></div>
                    <span className="truncate">{benefit}</span>
                  </div>
                ))}
                {tier.benefits.length > 3 && (
                  <p className="text-xs text-blue-600">+{tier.benefits.length - 3} more benefits</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Loyalty Activity</h3>
        <div className="space-y-4">
          {loyaltyMembers.slice(0, 4).flatMap(member => 
            (member.recentActivity || []).slice(0, 1).map((activity, idx) => (
              <div key={`${member.id}-${idx}`} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`p-2 rounded-full ${activity.type === 'earned' ? 'bg-green-100' : 'bg-red-100'}`}>
                    {activity.type === 'earned' ? (
                      <TrendingUp className="h-5 w-5 text-green-600" />
                    ) : (
                      <Gift className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{member.name}</p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${activity.type === 'earned' ? 'text-green-600' : 'text-red-600'}`}>
                    {activity.points > 0 ? '+' : ''}{activity.points} pts
                  </p>
                  <p className="text-xs text-gray-500">{new Date(activity.date).toLocaleDateString('en-IN')}</p>
                </div>
              </div>
            ))
          )}
          {loyaltyMembers.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Gift className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No loyalty activity yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Members Tab Component
  const MembersTab = () => (
    <div className="space-y-6">
      {/* Bulk Actions Bar */}
      {bulkSelected.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-blue-800 font-medium">{bulkSelected.length} members selected</span>
              <div className="flex items-center space-x-2">
                <select
                  onChange={(e) => bulkUpdateTier(e.target.value)}
                  className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Update Tier</option>
                  {tiers.filter(tier => tier !== 'All').map(tier => (
                    <option key={tier} value={tier}>{tier}</option>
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
                  onClick={() => deleteMembers(bulkSelected)}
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
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search members by name, company, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-full lg:w-80"
              />
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              <select
                value={filterTier}
                onChange={(e) => setFilterTier(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Tiers</option>
                {tiers.filter(tier => tier !== 'All').map(tier => (
                  <option key={tier} value={tier}>{tier}</option>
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
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowAddMember(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus size={16} />
              <span>Add Member</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-600">
            Showing {filteredMembers.length} of {loyaltyMembers.length} members
          </p>
          {bulkSelected.length > 0 && (
            <p className="text-sm text-blue-600 font-medium">
              {bulkSelected.length} selected
            </p>
          )}
        </div>
      </div>

      {/* Members Grid */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Loyalty Members ({filteredMembers.length})</h3>
          {filteredMembers.length > 0 && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={bulkSelected.length === filteredMembers.length && filteredMembers.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600">Select All</span>
            </div>
          )}
        </div>

        {filteredMembers.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No members found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters, or add your first member</p>
            <button 
              onClick={() => setShowAddMember(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Member
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMembers.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Rewards Tab Component
  const RewardsTab = () => (
    <div className="space-y-6">
      {/* Rewards Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Rewards</p>
              <h3 className="text-2xl font-bold text-gray-800">{rewardsCatalog.length}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">{rewardsCatalog.filter(r => r.status === 'Active').length} active</span>
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Gift className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Redemptions</p>
              <h3 className="text-2xl font-bold text-gray-800">{totalRedemptions}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">This month</span>
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Popular Rewards</p>
              <h3 className="text-2xl font-bold text-gray-800">{rewardsCatalog.filter(r => r.popular).length}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Most redeemed</span>
              </div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <Zap className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Points Redeemed</p>
              <h3 className="text-2xl font-bold text-gray-800">{rewardsCatalog.reduce((sum, r) => sum + ((r.points || 0) * (r.redemptionCount || 0)), 0).toLocaleString()}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Total points</span>
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <Star className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Rewards Catalog</h3>
            <p className="text-gray-600">Manage loyalty rewards and redemption options</p>
          </div>
          <button 
            onClick={() => setShowAddReward(true)}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus size={16} />
            <span>Add Reward</span>
          </button>
        </div>

        {rewardsCatalog.length === 0 ? (
          <div className="text-center py-12">
            <Gift className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No rewards available</h3>
            <p className="text-gray-600 mb-6">Create your first reward to get started</p>
            <button 
              onClick={() => setShowAddReward(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Reward
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewardsCatalog.map((reward) => (
              <div key={reward.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-2xl">{reward.image}</div>
                  <div className="flex items-center space-x-2">
                    {reward.popular && (
                      <div className="inline-flex items-center px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                        <Zap className="h-3 w-3 mr-1" />
                        Popular
                      </div>
                    )}
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      reward.status === 'Active' ? 'bg-green-100 text-green-800' : 
                      reward.status === 'Upcoming' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {reward.status}
                    </span>
                    <div className="relative">
                      <button 
                        onClick={() => setEditingReward(editingReward === reward.id ? null : reward.id)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                      {editingReward === reward.id && (
                        <div className="absolute right-0 top-6 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-32">
                          <button
                            onClick={() => {
                              setSelectedReward(reward);
                              setEditingReward(null);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
                          >
                            <Edit className="h-4 w-4" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => {
                              deleteReward(reward.id);
                              setEditingReward(null);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2 text-sm">{reward.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Points Required:</span>
                    <span className="font-bold text-purple-600">{reward.points}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-medium">{reward.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Validity:</span>
                    <span className="font-medium">{reward.validity}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Stock:</span>
                    <span className={`font-medium ${reward.stock === 'Limited' ? 'text-red-600' : 'text-green-600'}`}>
                      {reward.stock}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Redemptions:</span>
                    <span className="font-medium text-blue-600">{reward.redemptionCount || 0}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => setSelectedReward(reward)}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-medium transition-colors"
                  >
                    Redeem Now
                  </button>
                  <button 
                    onClick={() => {
                      setSelectedReward(reward);
                      setShowAddReward(true);
                    }}
                    className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Loyalty Program</h1>
            <p className="text-gray-600">Reward your best customers and build long-term relationships</p>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowImportModal(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Upload size={16} />
              <span>Import</span>
            </button>
            <button 
              onClick={() => setShowExportModal(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-4 flex space-x-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('members')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'members' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Members
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'rewards' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Rewards Catalog
          </button>
        </div>
      </div>

      {/* Main Content */}
      {activeTab === 'overview' && <OverviewTab />}
      {activeTab === 'members' && <MembersTab />}
      {activeTab === 'rewards' && <RewardsTab />}

      {/* Modals */}
      {showAddMember && (
        <MemberForm
          member={selectedMember}
          onSave={(data) => {
            if (selectedMember) {
              updateMember(selectedMember.id, data);
            } else {
              addMember(data);
            }
            setShowAddMember(false);
            setSelectedMember(null);
          }}
          onCancel={() => {
            setShowAddMember(false);
            setSelectedMember(null);
          }}
        />
      )}

      {showAddReward && (
        <RewardForm
          reward={selectedReward}
          onSave={(data) => {
            if (selectedReward) {
              updateReward(selectedReward.id, data);
            } else {
              addReward(data);
            }
            setShowAddReward(false);
            setSelectedReward(null);
          }}
          onCancel={() => {
            setShowAddReward(false);
            setSelectedReward(null);
          }}
        />
      )}

      {selectedMember && !showAddMember && (
        <MemberDetailModal
          member={selectedMember}
          onClose={() => setSelectedMember(null)}
          onEdit={(member) => {
            setSelectedMember(member);
            setShowAddMember(true);
          }}
        />
      )}

      {/* Import/Export Modals */}
      {showImportModal && <ImportModal />}
      {showExportModal && <ExportModal />}
    </div>
  );
};

export default IndianRetailLoyaltyProgram;