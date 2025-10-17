import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Download, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  IndianRupee,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  Star,
  UserPlus,
  FileText,
  Activity,
  ShoppingCart,
  Package,
  Truck,
  CreditCard,
  Smartphone,
  Store,
  Home,
  Building2,
  TrendingUp,
  Target,
  Gift,
  Percent,
  Clock,
  AlertCircle,
  CheckCircle,
  MessageSquare,
  Bell,
  X,
  Save
} from 'lucide-react';

// Enhanced Custom hook for localStorage persistence with validation
const useLocalStorage = (key, initialValue, validationFn = null) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      if (item) {
        const parsed = JSON.parse(item);
        // Validate the data if validation function is provided
        if (validationFn) {
          return validationFn(parsed) ? parsed : initialValue;
        }
        return parsed;
      }
      return initialValue;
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

// Customer data validation and normalization
const validateCustomerData = (data) => {
  if (!Array.isArray(data)) return false;
  
  return data.every(item => 
    item && 
    typeof item === 'object' && 
    'id' in item
  );
};

const normalizeCustomer = (customer) => {
  const defaults = {
    id: Date.now(),
    name: '',
    email: '',
    phone: '',
    whatsapp: '',
    company: '',
    location: '',
    address: '',
    pincode: '',
    state: '',
    gst: '',
    businessType: 'General Store',
    value: 0,
    lastPurchase: 0,
    totalOrders: 0,
    status: 'Regular Customer',
    lastContact: new Date().toISOString().split('T')[0],
    joiningDate: new Date().toISOString().split('T')[0],
    source: 'Walk-in',
    tags: [],
    paymentMethods: [],
    preferredPayment: 'Cash',
    creditLimit: 0,
    outstandingAmount: 0,
    loyaltyPoints: 0,
    segment: 'Standard',
    language: 'Hindi',
    birthday: '',
    anniversary: '',
    family: {
      spouse: '',
      children: 0
    },
    preferences: {
      categories: [],
      brands: [],
      offers: ''
    }
  };

  return { ...defaults, ...customer };
};

const IndianRetailCRM = () => {
  // Persist all important states in localStorage
  const [activeTab, setActiveTab] = useLocalStorage('retailCRM_activeTab', 'dashboard');
  const [customers, setCustomers] = useLocalStorage('retailCRM_customers', [], validateCustomerData);
  const [searchTerm, setSearchTerm] = useLocalStorage('retailCRM_searchTerm', '');
  const [filterStatus, setFilterStatus] = useLocalStorage('retailCRM_filterStatus', 'All');
  const [filterSegment, setFilterSegment] = useLocalStorage('retailCRM_filterSegment', 'All');
  
  // Normalize customers data on component mount
  useEffect(() => {
    if (customers.length > 0) {
      const normalizedCustomers = customers.map(normalizeCustomer);
      setCustomers(normalizedCustomers);
    }
  }, []);

  // Non-persisted states (temporary UI states)
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddCustomer, setShowAddCustomer] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const statuses = ['All', 'VIP Customer', 'Premium Customer', 'Regular Customer', 'New Customer', 'Inactive'];
  const segments = ['All', 'Premium', 'Standard', 'Basic'];
  const businessTypes = ['General Store', 'Kirana Store', 'Super Market', 'Grocery Store', 'Wholesale', 'Distributor'];
  const paymentMethods = ['Cash', 'UPI', 'Card', 'Credit', 'Bank Transfer'];
  const contactSources = ['Walk-in', 'Referral', 'Direct', 'Website', 'Social Media', 'Campaign'];

  // Enhanced CRM Analytics Data with safe defaults
  const crmMetrics = {
    totalCustomers: customers.length,
    activeCustomers: customers.filter(c => c.status !== 'Inactive').length,
    totalRevenue: customers.reduce((sum, c) => sum + (c.value || 0), 0),
    averageOrderValue: customers.length > 0 ? 
      customers.reduce((sum, c) => sum + (c.lastPurchase || 0), 0) / customers.length : 0,
    totalOrders: customers.reduce((sum, c) => sum + (c.totalOrders || 0), 0),
    loyaltyMembers: customers.filter(c => (c.loyaltyPoints || 0) > 0).length,
    creditCustomers: customers.filter(c => (c.outstandingAmount || 0) > 0).length,
    totalOutstanding: customers.reduce((sum, c) => sum + (c.outstandingAmount || 0), 0),
    upiUsers: customers.filter(c => (c.paymentMethods || []).includes('UPI')).length,
    premiumCustomers: customers.filter(c => c.segment === 'Premium').length
  };

  const recentActivities = [];

  // Enhanced filtered customers with safe property access
  const filteredCustomers = customers.filter(customer => {
    const safeCustomer = normalizeCustomer(customer);
    
    const matchesSearch = 
      (safeCustomer.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (safeCustomer.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (safeCustomer.phone || '').includes(searchTerm) ||
      (safeCustomer.location || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = filterStatus === 'All' || safeCustomer.status === filterStatus;
    const matchesSegment = filterSegment === 'All' || safeCustomer.segment === filterSegment;

    return matchesSearch && matchesStatus && matchesSegment;
  });

  // Enhanced CRUD Operations with data normalization
  const addCustomer = (customerData) => {
    const newCustomer = normalizeCustomer({
      ...customerData,
      id: Date.now() + Math.random() // More unique ID
    });
    setCustomers(prev => [...prev, newCustomer]);
  };

  const updateCustomer = (id, updatedData) => {
    setCustomers(prev => 
      prev.map(customer => 
        customer.id === id ? normalizeCustomer({ ...customer, ...updatedData }) : customer
      )
    );
  };

  const deleteCustomer = (id) => {
    setCustomers(prev => prev.filter(customer => customer.id !== id));
  };

  const deleteCustomers = (ids) => {
    setCustomers(prev => prev.filter(customer => !ids.includes(customer.id)));
    setBulkSelected([]);
  };

  // Bulk operations
  const handleBulkSelect = (customerId) => {
    setBulkSelected(prev =>
      prev.includes(customerId)
        ? prev.filter(id => id !== customerId)
        : [...prev, customerId]
    );
  };

  const handleSelectAll = () => {
    if (bulkSelected.length === filteredCustomers.length) {
      setBulkSelected([]);
    } else {
      setBulkSelected(filteredCustomers.map(customer => customer.id));
    }
  };

  const bulkUpdateStatus = (newStatus) => {
    setCustomers(prev => 
      prev.map(customer => 
        bulkSelected.includes(customer.id) ? normalizeCustomer({ ...customer, status: newStatus }) : customer
      )
    );
    setBulkSelected([]);
  };

  const bulkUpdateSegment = (newSegment) => {
    setCustomers(prev => 
      prev.map(customer => 
        bulkSelected.includes(customer.id) ? normalizeCustomer({ ...customer, segment: newSegment }) : customer
      )
    );
    setBulkSelected([]);
  };

  // Export Data Functionality
  const exportToCSV = () => {
    setIsExporting(true);
    setExportProgress(0);
    
    const dataToExport = filteredCustomers.length > 0 ? filteredCustomers : customers;
    
    if (dataToExport.length === 0) {
      alert('No data to export!');
      setIsExporting(false);
      return;
    }

    const progressInterval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 100);

    // Define CSV headers
    const headers = [
      'Customer ID',
      'Name',
      'Company',
      'Phone',
      'Email',
      'WhatsApp',
      'Location',
      'Address',
      'Pincode',
      'State',
      'GST Number',
      'Business Type',
      'Status',
      'Segment',
      'Source',
      'Total Value (₹)',
      'Last Purchase (₹)',
      'Total Orders',
      'Loyalty Points',
      'Credit Limit (₹)',
      'Outstanding Amount (₹)',
      'Preferred Payment',
      'Payment Methods',
      'Tags',
      'Joining Date',
      'Last Contact',
      'Language',
      'Birthday',
      'Anniversary'
    ];

    // Convert data to CSV rows with safe property access
    const csvRows = dataToExport.map((customer, index) => {
      setExportProgress(30 + (index / dataToExport.length) * 60);
      const safeCustomer = normalizeCustomer(customer);
      
      return [
        safeCustomer.id,
        `"${safeCustomer.name || ''}"`,
        `"${safeCustomer.company || ''}"`,
        safeCustomer.phone || '',
        safeCustomer.email || '',
        safeCustomer.whatsapp || '',
        `"${safeCustomer.location || ''}"`,
        `"${safeCustomer.address || ''}"`,
        safeCustomer.pincode || '',
        safeCustomer.state || '',
        safeCustomer.gst || '',
        safeCustomer.businessType || '',
        safeCustomer.status || '',
        safeCustomer.segment || '',
        safeCustomer.source || '',
        safeCustomer.value || 0,
        safeCustomer.lastPurchase || 0,
        safeCustomer.totalOrders || 0,
        safeCustomer.loyaltyPoints || 0,
        safeCustomer.creditLimit || 0,
        safeCustomer.outstandingAmount || 0,
        safeCustomer.preferredPayment || '',
        `"${(safeCustomer.paymentMethods || []).join(', ')}"`,
        `"${(safeCustomer.tags || []).join(', ')}"`,
        safeCustomer.joiningDate || '',
        safeCustomer.lastContact || '',
        safeCustomer.language || '',
        safeCustomer.birthday || '',
        safeCustomer.anniversary || ''
      ].join(',');
    });

    // Combine headers and rows
    const csvContent = [headers.join(','), ...csvRows].join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `retail_customers_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setExportProgress(100);
    setTimeout(() => {
      setIsExporting(false);
      setExportProgress(0);
    }, 500);
    
    clearInterval(progressInterval);
  };

  const exportCustomerSummary = () => {
    setIsExporting(true);
    setExportProgress(0);

    const progressInterval = setInterval(() => {
      setExportProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 15;
      });
    }, 100);

    const summaryData = [
      ['RETAIL CRM CUSTOMER SUMMARY REPORT'],
      ['Generated on:', new Date().toLocaleDateString('en-IN')],
      [''],
      ['OVERVIEW METRICS'],
      ['Total Customers:', crmMetrics.totalCustomers],
      ['Active Customers:', crmMetrics.activeCustomers],
      ['Total Revenue:', `₹${crmMetrics.totalRevenue.toLocaleString('en-IN')}`],
      ['Total Orders:', crmMetrics.totalOrders],
      ['Loyalty Members:', crmMetrics.loyaltyMembers],
      ['Credit Customers:', crmMetrics.creditCustomers],
      ['Total Outstanding:', `₹${crmMetrics.totalOutstanding.toLocaleString('en-IN')}`],
      [''],
      ['CUSTOMER DISTRIBUTION'],
      ['VIP Customers:', customers.filter(c => c.status === 'VIP Customer').length],
      ['Premium Customers:', customers.filter(c => c.status === 'Premium Customer').length],
      ['Regular Customers:', customers.filter(c => c.status === 'Regular Customer').length],
      ['New Customers:', customers.filter(c => c.status === 'New Customer').length],
      ['Inactive Customers:', customers.filter(c => c.status === 'Inactive').length],
      [''],
      ['SEGMENT ANALYSIS'],
      ['Premium Segment:', customers.filter(c => c.segment === 'Premium').length],
      ['Standard Segment:', customers.filter(c => c.segment === 'Standard').length],
      ['Basic Segment:', customers.filter(c => c.segment === 'Basic').length],
      [''],
      ['BUSINESS TYPE DISTRIBUTION']
    ];

    // Add business type distribution
    businessTypes.forEach(type => {
      const count = customers.filter(c => c.businessType === type).length;
      summaryData.push([`${type}:`, count]);
    });

    summaryData.push([''], ['REPORT END']);

    const csvContent = summaryData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `customer_summary_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setExportProgress(100);
    setTimeout(() => {
      setIsExporting(false);
      setExportProgress(0);
    }, 500);
    
    clearInterval(progressInterval);
  };

  // Utility functions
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
      'VIP Customer': 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
      'Premium Customer': 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      'Regular Customer': 'bg-blue-100 text-blue-800',
      'New Customer': 'bg-green-100 text-green-800',
      'Inactive': 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // Export Modal Component
  const ExportModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Export Data</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-3">
            <button
              onClick={() => { exportToCSV(); onClose(); }}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-blue-600" />
                <div className="text-left">
                  <p className="font-medium">Export as CSV</p>
                  <p className="text-sm text-gray-500">Compatible with Excel, Sheets</p>
                </div>
              </div>
              <Download className="h-4 w-4 text-gray-400" />
            </button>

            <button
              onClick={() => { exportCustomerSummary(); onClose(); }}
              className="w-full flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <Activity className="h-5 w-5 text-green-600" />
                <div className="text-left">
                  <p className="font-medium">Export Summary Report</p>
                  <p className="text-sm text-gray-500">Key metrics and analytics</p>
                </div>
              </div>
              <TrendingUp className="h-4 w-4 text-gray-400" />
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="h-5 w-5 text-blue-600 mt-0.5">ℹ️</div>
              <div className="text-sm text-blue-800">
                <p className="font-medium">Export Information</p>
                <p>CSV export includes all customer data with proper Indian number formatting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Progress Bar Component for Export
  const ExportProgress = () => (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 min-w-64 z-50">
      <div className="flex items-center space-x-3 mb-2">
        <Download className="h-5 w-5 text-blue-600 animate-pulse" />
        <span className="font-medium text-sm">Exporting Data...</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${exportProgress}%` }}
        ></div>
      </div>
      <div className="text-xs text-gray-500 mt-1 text-right">
        {exportProgress}% Complete
      </div>
    </div>
  );

  // Customer Form Component
  const CustomerForm = ({ customer, onSave, onCancel }) => {
    const [formData, setFormData] = useState(() => {
      const baseData = {
        name: '',
        email: '',
        phone: '',
        whatsapp: '',
        company: '',
        location: '',
        address: '',
        pincode: '',
        state: '',
        gst: '',
        businessType: 'General Store',
        value: 0,
        lastPurchase: 0,
        totalOrders: 0,
        status: 'Regular Customer',
        lastContact: new Date().toISOString().split('T')[0],
        joiningDate: new Date().toISOString().split('T')[0],
        source: 'Walk-in',
        tags: [],
        paymentMethods: [],
        preferredPayment: 'Cash',
        creditLimit: 0,
        outstandingAmount: 0,
        loyaltyPoints: 0,
        segment: 'Standard',
        language: 'Hindi',
        birthday: '',
        anniversary: ''
      };
      
      return customer ? normalizeCustomer(customer) : baseData;
    });

    const [newTag, setNewTag] = useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      onSave(formData);
    };

    const addTag = () => {
      if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
        setFormData({
          ...formData,
          tags: [...formData.tags, newTag.trim()]
        });
        setNewTag('');
      }
    };

    const removeTag = (tagToRemove) => {
      setFormData({
        ...formData,
        tags: formData.tags.filter(tag => tag !== tagToRemove)
      });
    };

    const togglePaymentMethod = (method) => {
      setFormData({
        ...formData,
        paymentMethods: formData.paymentMethods.includes(method)
          ? formData.paymentMethods.filter(m => m !== method)
          : [...formData.paymentMethods, method]
      });
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {customer ? 'Edit Customer' : 'Add New Customer'}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Birthday</label>
                  <input
                    type="date"
                    value={formData.birthday}
                    onChange={(e) => setFormData({...formData, birthday: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Anniversary</label>
                  <input
                    type="date"
                    value={formData.anniversary}
                    onChange={(e) => setFormData({...formData, anniversary: e.target.value})}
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
                    {businessTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                  <input
                    type="text"
                    value={formData.pincode}
                    onChange={(e) => setFormData({...formData, pincode: e.target.value})}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                  <input
                    type="text"
                    value={formData.gst}
                    onChange={(e) => setFormData({...formData, gst: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Customer Classification */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Customer Classification</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Segment</label>
                  <select
                    value={formData.segment}
                    onChange={(e) => setFormData({...formData, segment: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {segments.filter(segment => segment !== 'All').map(segment => (
                      <option key={segment} value={segment}>{segment}</option>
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
                    {contactSources.map(source => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Financial Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Financial Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Value (₹)</label>
                  <input
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData({...formData, value: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Purchase (₹)</label>
                  <input
                    type="number"
                    value={formData.lastPurchase}
                    onChange={(e) => setFormData({...formData, lastPurchase: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Total Orders</label>
                  <input
                    type="number"
                    value={formData.totalOrders}
                    onChange={(e) => setFormData({...formData, totalOrders: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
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
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Outstanding (₹)</label>
                  <input
                    type="number"
                    value={formData.outstandingAmount}
                    onChange={(e) => setFormData({...formData, outstandingAmount: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Loyalty Points</label>
                  <input
                    type="number"
                    value={formData.loyaltyPoints}
                    onChange={(e) => setFormData({...formData, loyaltyPoints: parseInt(e.target.value) || 0})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Payment Methods</h4>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-3">
                  {paymentMethods.map(method => (
                    <label key={method} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.paymentMethods.includes(method)}
                        onChange={() => togglePaymentMethod(method)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">{method}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Payment</label>
                  <select
                    value={formData.preferredPayment}
                    onChange={(e) => setFormData({...formData, preferredPayment: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {paymentMethods.map(method => (
                      <option key={method} value={method}>{method}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Tags</h4>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags.map((tag, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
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
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Add a tag..."
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                />
                <button
                  type="button"
                  onClick={addTag}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Tag
                </button>
              </div>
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
                <span>{customer ? 'Update Customer' : 'Add Customer'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Enhanced Customer Card Component with safe data access
  const CustomerCard = ({ customer }) => {
    const safeCustomer = normalizeCustomer(customer);
    
    return (
      <div key={safeCustomer.id} className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white">
        <div className="flex items-center space-x-3">
          <div>
            <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
              {safeCustomer.name ? safeCustomer.name.split(' ').map(n => n[0]).join('') : '?'}
            </div>
          </div>
          <div className="flex w-full items-start justify-between">
            <div className="flex flex-col items-start">
              <h4 className="font-semibold text-gray-900 truncate">
                {safeCustomer.name || 'Unnamed Customer'}
              </h4>
              <p className="text-sm text-gray-500 truncate">{safeCustomer.company || 'No Company'}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(safeCustomer.status)}`}>
                  {safeCustomer.status || 'Unknown'}
                </span>
                <span className="text-xs text-gray-500">{safeCustomer.location || 'No Location'}</span>
              </div>
            </div>
            <div className='flex flex-col items-end'>
              <p className="font-semibold text-gray-900">{formatIndianCurrency(safeCustomer.value)}</p>
              <p className="text-sm text-gray-500">Total Value</p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Phone size={14} className="mr-1" />
              <span>{safeCustomer.phone || 'No Phone'}</span>
            </div>
            <div className="flex items-center">
              <MapPin size={14} className="mr-1" />
              <span>{safeCustomer.businessType || 'Unknown'}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setSelectedCustomer(safeCustomer)}
              className="text-blue-600 hover:text-blue-900 p-1" 
              title="View Customer"
            >
              <Eye size={16} />
            </button>
            <button 
              onClick={() => {
                setEditingCustomer(safeCustomer);
                setShowAddCustomer(true);
              }}
              className="text-green-600 hover:text-green-900 p-1" 
              title="Edit Customer"
            >
              <Edit size={16} />
            </button>
            <button 
              onClick={() => deleteCustomer(safeCustomer.id)}
              className="text-red-600 hover:text-red-900 p-1" 
              title="Delete Customer"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Customer Detail Modal Component
  const CustomerDetailModal = ({ customer, onClose, onEdit }) => {
    const safeCustomer = normalizeCustomer(customer);
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Customer Details</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  onEdit(safeCustomer);
                  onClose();
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Edit Customer
              </button>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="p-6 space-y-6">
            {/* Customer Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <p className="text-sm text-gray-900">{safeCustomer.name || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                <p className="text-sm text-gray-900">{safeCustomer.company || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <p className="text-sm text-gray-900">{safeCustomer.phone || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <p className="text-sm text-gray-900">{safeCustomer.email || 'Not provided'}</p>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <p className="text-sm text-gray-900">{safeCustomer.address || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                <p className="text-sm text-gray-900">{safeCustomer.gst || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                <p className="text-sm text-gray-900">{safeCustomer.businessType || 'Not provided'}</p>
              </div>
            </div>

            {/* Financial Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Value</p>
                <p className="text-lg font-semibold text-green-600">{formatIndianCurrency(safeCustomer.value)}</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Orders</p>
                <p className="text-lg font-semibold text-blue-600">{safeCustomer.totalOrders || 0}</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <p className="text-sm text-gray-600">Loyalty Points</p>
                <p className="text-lg font-semibold text-yellow-600">{safeCustomer.loyaltyPoints || 0}</p>
              </div>
              <div className="text-center p-4 bg-red-50 rounded-lg">
                <p className="text-sm text-gray-600">Outstanding</p>
                <p className="text-lg font-semibold text-red-600">{formatIndianCurrency(safeCustomer.outstandingAmount)}</p>
              </div>
            </div>

            {/* Customer Classification */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Customer Classification</h4>
              <div className="flex flex-wrap gap-2">
                <span className={`inline-flex px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(safeCustomer.status)}`}>
                  {safeCustomer.status || 'Unknown'}
                </span>
                <span className="inline-flex px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">
                  {safeCustomer.segment || 'Unknown'} Segment
                </span>
                <span className="inline-flex px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full">
                  Source: {safeCustomer.source || 'Unknown'}
                </span>
              </div>
            </div>

            {/* Payment Methods */}
            {safeCustomer.paymentMethods && safeCustomer.paymentMethods.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Payment Methods</h4>
                <div className="flex flex-wrap gap-2">
                  {safeCustomer.paymentMethods.map((method, index) => (
                    <span key={index} className="inline-flex px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                      {method}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  Preferred: <span className="font-medium">{safeCustomer.preferredPayment || 'Not set'}</span>
                </p>
              </div>
            )}

            {/* Tags */}
            {safeCustomer.tags && safeCustomer.tags.length > 0 && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {safeCustomer.tags.map((tag, index) => (
                    <span key={index} className="inline-flex px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const CustomerDashboard = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {/* Total Customers Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Customers</p>
              <h3 className="text-2xl font-bold text-gray-800">{crmMetrics.totalCustomers}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Active: {crmMetrics.activeCustomers}</span>
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
          </div>
        </div>

        {/* Total Revenue Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Revenue</p>
              <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(crmMetrics.totalRevenue)}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Avg: {formatIndianCurrency(crmMetrics.averageOrderValue)}</span>
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <IndianRupee className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        {/* Total Orders Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Orders</p>
              <h3 className="text-2xl font-bold text-gray-800">{crmMetrics.totalOrders}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Premium: {crmMetrics.premiumCustomers}</span>
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <ShoppingCart className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Outstanding Amount Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Outstanding</p>
              <h3 className="text-2xl font-bold text-gray-800">{formatIndianCurrency(crmMetrics.totalOutstanding)}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">From: {crmMetrics.creditCustomers} customers</span>
              </div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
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
              <p className="text-lg font-semibold">{crmMetrics.upiUsers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Gift className="h-5 w-5 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Loyalty Members</p>
              <p className="text-lg font-semibold">{crmMetrics.loyaltyMembers}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Growth Rate</p>
              <p className="text-lg font-semibold">+23.5%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Activities</h3>
        <ul className="space-y-4">
          {recentActivities.map((activity) => (
            <li key={activity.id} className="flex items-center">
              <div className="p-2 rounded-full bg-blue-100">
                <activity.icon className={`h-5 w-5 ${activity.color}`} />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{activity.customer}</p>
                <p className="text-xs text-gray-500">{activity.action} • {activity.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  const CustomerList = () => (
    <div className="space-y-6">
      {/* Bulk Actions Bar */}
      {bulkSelected.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-blue-800 font-medium">{bulkSelected.length} customers selected</span>
              <div className="flex items-center space-x-2">
                <select
                  onChange={(e) => bulkUpdateStatus(e.target.value)}
                  className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Update Status</option>
                  {statuses.filter(status => status !== 'All').map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                <select
                  onChange={(e) => bulkUpdateSegment(e.target.value)}
                  className="border border-blue-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Update Segment</option>
                  {segments.filter(segment => segment !== 'All').map(segment => (
                    <option key={segment} value={segment}>{segment}</option>
                  ))}
                </select>
                <button 
                  onClick={() => deleteCustomers(bulkSelected)}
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
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search customers..."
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
              <option value="VIP Customer">VIP Customer</option>
              <option value="Premium Customer">Premium Customer</option>
              <option value="Regular Customer">Regular Customer</option>
              <option value="New Customer">New Customer</option>
              <option value="Inactive">Inactive</option>
            </select>

            <select
              value={filterSegment}
              onChange={(e) => setFilterSegment(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="All">All Segments</option>
              <option value="Premium">Premium</option>
              <option value="Standard">Standard</option>
              <option value="Basic">Basic</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setShowAddCustomer(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus size={16} />
              <span>Add Customer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Customers List */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Customers ({filteredCustomers.length})</h3>
          {filteredCustomers.length > 0 && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={bulkSelected.length === filteredCustomers.length && filteredCustomers.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600">Select All</span>
            </div>
          )}
        </div>

        {filteredCustomers.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
            <button 
              onClick={() => setShowAddCustomer(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Customer
            </button>
          </div>
        ) : (
          <div className="max-h-72 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-4">
              {filteredCustomers.map((customer) => (
                <CustomerCard key={customer.id} customer={customer} />
              ))}
            </div>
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
            <h1 className="text-2xl font-bold text-gray-800">Retail CRM</h1>
            <p className="text-gray-600">Manage customers from small shops to supermarkets</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-600">
              <Bell className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setShowExportModal(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Download size={16} />
              <span>Export Data</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-4 flex space-x-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'dashboard' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'customers' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Customers
          </button>
        </div>
      </div>

      {/* Main Content */}
      {activeTab === 'dashboard' && <CustomerDashboard />}
      {activeTab === 'customers' && <CustomerList />}

      {/* Modals */}
      {showAddCustomer && (
        <CustomerForm
          customer={editingCustomer}
          onSave={(data) => {
            if (editingCustomer) {
              updateCustomer(editingCustomer.id, data);
            } else {
              addCustomer(data);
            }
            setShowAddCustomer(false);
            setEditingCustomer(null);
          }}
          onCancel={() => {
            setShowAddCustomer(false);
            setEditingCustomer(null);
          }}
        />
      )}

      {selectedCustomer && !showAddCustomer && (
        <CustomerDetailModal
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          onEdit={(customer) => {
            setEditingCustomer(customer);
            setShowAddCustomer(true);
          }}
        />
      )}

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal onClose={() => setShowExportModal(false)} />
      )}

      {/* Export Progress */}
      {isExporting && <ExportProgress />}
    </div>
  );
};

export default IndianRetailCRM;