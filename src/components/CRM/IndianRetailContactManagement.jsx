import React, { useState, useEffect } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building, 
  Calendar,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  MessageSquare,
  Video,
  UserCheck,
  Tag,
  Star,
  IndianRupee,
  Smartphone,
  CreditCard,
  Store,
  Package,
  Gift,
  Clock,
  AlertCircle,
  CheckCircle,
  FileText,
  Users,
  TrendingUp,
  Target,
  Home,
  Building2,
  Truck,
  ShoppingCart,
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

// Contact data validation and normalization
const validateContactData = (data) => {
  if (!Array.isArray(data)) return false;
  return data.every(item => item && typeof item === 'object' && 'id' in item);
};

const normalizeContact = (contact) => {
  const defaults = {
    id: Date.now() + Math.random(),
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    mobile: '',
    whatsapp: '',
    alternatePhone: '',
    company: '',
    title: 'Owner',
    department: 'Management',
    businessType: 'General Store',
    address: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    country: 'India',
    gstNumber: '',
    panNumber: '',
    aadharNumber: '',
    businessLicense: '',
    birthday: '',
    anniversary: '',
    joiningDate: new Date().toISOString().split('T')[0],
    source: 'Walk-in',
    referredBy: '',
    tags: [],
    notes: '',
    preferredContact: 'WhatsApp',
    preferredLanguage: 'Hindi',
    status: 'Active',
    customerSegment: 'Standard',
    creditLimit: 0,
    outstandingAmount: 0,
    paymentTerms: '30 days',
    preferredPaymentMode: 'UPI',
    loyaltyMember: false,
    loyaltyPoints: 0,
    totalPurchases: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    lastOrderAmount: 0,
    displayName: '',
    recentActivity: [],
    family: {
      spouse: '',
      children: 0,
      spousePhone: ''
    },
    businessDetails: {
      establishedYear: new Date().getFullYear(),
      employeeCount: 0,
      monthlyTurnover: 0,
      mainProducts: [],
      suppliers: [],
      competitors: []
    },
    preferences: {
      categories: [],
      brands: [],
      offerTypes: [],
      communicationTime: 'Morning',
      visitingDays: []
    },
    socialProfiles: {
      whatsapp: '',
      facebook: '',
      instagram: ''
    }
  };

  const normalized = { ...defaults, ...contact };
  // Ensure displayName is always set
  normalized.displayName = `${normalized.firstName || ''} ${normalized.lastName || ''}`.trim() || 'Unnamed Contact';
  return normalized;
};

const IndianRetailContactManagement = () => {
  // Persist all important states in localStorage
  const [contacts, setContacts] = useLocalStorage('retailContacts', [], validateContactData);
  const [searchTerm, setSearchTerm] = useLocalStorage('retailCRM_searchTerm', '');
  const [filterBusinessType, setFilterBusinessType] = useLocalStorage('retailCRM_filterBusinessType', 'All');
  const [filterSegment, setFilterSegment] = useLocalStorage('retailCRM_filterSegment', 'All');
  const [filterStatus, setFilterStatus] = useLocalStorage('retailCRM_filterStatus', 'All');
  const [activeView, setActiveView] = useLocalStorage('retailCRM_activeView', 'cards');
  
  // Normalize contacts data on component mount
  useEffect(() => {
    if (contacts.length > 0) {
      const normalizedContacts = contacts.map(normalizeContact);
      setContacts(normalizedContacts);
    }
  }, []);

  // Non-persisted states (temporary UI states)
  const [selectedContact, setSelectedContact] = useState(null);
  const [showAddContact, setShowAddContact] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [exportProgress, setExportProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  const businessTypes = ['All', 'General Store', 'Kirana Store', 'Super Market', 'Grocery Store', 'Wholesale', 'Distributor'];
  const segments = ['All', 'Premium', 'Standard', 'Basic'];
  const statuses = ['All', 'Active', 'Inactive', 'Lead', 'Prospect'];
  const paymentModes = ['UPI', 'Cash', 'Credit Card', 'Bank Transfer', 'Cheque'];
  const contactSources = ['Walk-in', 'Referral', 'Direct', 'Website', 'Social Media', 'Campaign'];

  // Enhanced filtered contacts with safe property access
  const filteredContacts = contacts.filter(contact => {
    const safeContact = normalizeContact(contact);
    
    const matchesSearch = 
      (safeContact.displayName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (safeContact.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (safeContact.phone || '').includes(searchTerm) ||
      (safeContact.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (safeContact.area || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (safeContact.city || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBusinessType = filterBusinessType === 'All' || safeContact.businessType === filterBusinessType;
    const matchesSegment = filterSegment === 'All' || safeContact.customerSegment === filterSegment;
    const matchesStatus = filterStatus === 'All' || safeContact.status === filterStatus;

    return matchesSearch && matchesBusinessType && matchesSegment && matchesStatus;
  });

  // Enhanced CRUD Operations with data normalization
  const addContact = (contactData) => {
    const newContact = normalizeContact({
      ...contactData,
      id: Date.now() + Math.random() // More unique ID
    });
    setContacts(prev => [...prev, newContact]);
  };

  const updateContact = (id, updatedData) => {
    setContacts(prev => 
      prev.map(contact => 
        contact.id === id ? normalizeContact({ ...contact, ...updatedData }) : contact
      )
    );
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(contact => contact.id !== id));
  };

  const deleteContacts = (ids) => {
    setContacts(prev => prev.filter(contact => !ids.includes(contact.id)));
    setBulkSelected([]);
  };

  // Bulk operations
  const handleBulkSelect = (contactId) => {
    setBulkSelected(prev =>
      prev.includes(contactId)
        ? prev.filter(id => id !== contactId)
        : [...prev, contactId]
    );
  };

  const handleSelectAll = () => {
    if (bulkSelected.length === filteredContacts.length) {
      setBulkSelected([]);
    } else {
      setBulkSelected(filteredContacts.map(contact => contact.id));
    }
  };

  const bulkUpdateStatus = (newStatus) => {
    setContacts(prev => 
      prev.map(contact => 
        bulkSelected.includes(contact.id) ? normalizeContact({ ...contact, status: newStatus }) : contact
      )
    );
    setBulkSelected([]);
  };

  const bulkUpdateSegment = (newSegment) => {
    setContacts(prev => 
      prev.map(contact => 
        bulkSelected.includes(contact.id) ? normalizeContact({ ...contact, customerSegment: newSegment }) : contact
      )
    );
    setBulkSelected([]);
  };

  // Export Data Functionality
  const exportToCSV = () => {
    setIsExporting(true);
    setExportProgress(0);
    
    const dataToExport = filteredContacts.length > 0 ? filteredContacts : contacts;
    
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
      'Contact ID',
      'First Name',
      'Last Name',
      'Display Name',
      'Email',
      'Phone',
      'Mobile',
      'WhatsApp',
      'Company',
      'Title',
      'Business Type',
      'Address',
      'Area',
      'City',
      'State',
      'Pincode',
      'GST Number',
      'Status',
      'Customer Segment',
      'Source',
      'Total Purchases (₹)',
      'Total Orders',
      'Outstanding Amount (₹)',
      'Credit Limit (₹)',
      'Loyalty Points',
      'Preferred Payment',
      'Loyalty Member',
      'Tags',
      'Notes',
      'Joining Date',
      'Birthday',
      'Anniversary'
    ];

    // Convert data to CSV rows with safe property access
    const csvRows = dataToExport.map((contact, index) => {
      setExportProgress(30 + (index / dataToExport.length) * 60);
      const safeContact = normalizeContact(contact);
      
      return [
        safeContact.id,
        `"${safeContact.firstName || ''}"`,
        `"${safeContact.lastName || ''}"`,
        `"${safeContact.displayName || ''}"`,
        safeContact.email || '',
        safeContact.phone || '',
        safeContact.mobile || '',
        safeContact.whatsapp || '',
        `"${safeContact.company || ''}"`,
        safeContact.title || '',
        safeContact.businessType || '',
        `"${safeContact.address || ''}"`,
        safeContact.area || '',
        safeContact.city || '',
        safeContact.state || '',
        safeContact.pincode || '',
        safeContact.gstNumber || '',
        safeContact.status || '',
        safeContact.customerSegment || '',
        safeContact.source || '',
        safeContact.totalPurchases || 0,
        safeContact.totalOrders || 0,
        safeContact.outstandingAmount || 0,
        safeContact.creditLimit || 0,
        safeContact.loyaltyPoints || 0,
        safeContact.preferredPaymentMode || '',
        safeContact.loyaltyMember ? 'Yes' : 'No',
        `"${(safeContact.tags || []).join('; ')}"`,
        `"${(safeContact.notes || '').replace(/"/g, '""')}"`,
        safeContact.joiningDate || '',
        safeContact.birthday || '',
        safeContact.anniversary || ''
      ].join(',');
    });

    // Combine headers and rows
    const csvContent = [headers.join(','), ...csvRows].join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `retail_contacts_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setExportProgress(100);
    setTimeout(() => {
      setIsExporting(false);
      setExportProgress(0);
      setShowExportModal(false);
    }, 500);
    
    clearInterval(progressInterval);
  };

  const exportContactSummary = () => {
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
      ['RETAIL CONTACT MANAGEMENT SUMMARY REPORT'],
      ['Generated on:', new Date().toLocaleDateString('en-IN')],
      [''],
      ['OVERVIEW METRICS'],
      ['Total Contacts:', contacts.length],
      ['Active Contacts:', contacts.filter(c => c.status === 'Active').length],
      ['Premium Contacts:', contacts.filter(c => c.customerSegment === 'Premium').length],
      ['Total Revenue:', `₹${contacts.reduce((sum, c) => sum + (c.totalPurchases || 0), 0).toLocaleString('en-IN')}`],
      ['Total Outstanding:', `₹${contacts.reduce((sum, c) => sum + (c.outstandingAmount || 0), 0).toLocaleString('en-IN')}`],
      ['Loyalty Members:', contacts.filter(c => c.loyaltyMember).length],
      [''],
      ['CONTACT DISTRIBUTION'],
      ['Active:', contacts.filter(c => c.status === 'Active').length],
      ['Inactive:', contacts.filter(c => c.status === 'Inactive').length],
      ['Leads:', contacts.filter(c => c.status === 'Lead').length],
      ['Prospects:', contacts.filter(c => c.status === 'Prospect').length],
      [''],
      ['SEGMENT ANALYSIS'],
      ['Premium Segment:', contacts.filter(c => c.customerSegment === 'Premium').length],
      ['Standard Segment:', contacts.filter(c => c.customerSegment === 'Standard').length],
      ['Basic Segment:', contacts.filter(c => c.customerSegment === 'Basic').length],
      [''],
      ['BUSINESS TYPE DISTRIBUTION']
    ];

    // Add business type distribution
    businessTypes.filter(type => type !== 'All').forEach(type => {
      const count = contacts.filter(c => c.businessType === type).length;
      summaryData.push([`${type}:`, count]);
    });

    summaryData.push([''], ['REPORT END']);

    const csvContent = summaryData.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `contact_summary_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setExportProgress(100);
    setTimeout(() => {
      setIsExporting(false);
      setExportProgress(0);
      setShowExportModal(false);
    }, 500);
    
    clearInterval(progressInterval);
  };

  // Import Data Functionality
  const handleImport = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csvContent = e.target.result;
        const lines = csvContent.split('\n');
        const headers = lines[0].split(',').map(header => header.trim().replace(/"/g, ''));
        
        const importedContacts = [];
        
        for (let i = 1; i < lines.length; i++) {
          if (!lines[i].trim()) continue;
          
          const values = lines[i].split(',').map(value => 
            value.trim().replace(/^"|"$/g, '')
          );
          
          const contactData = {};
          headers.forEach((header, index) => {
            if (values[index]) {
              // Map CSV headers to contact properties
              switch(header.toLowerCase()) {
                case 'first name':
                  contactData.firstName = values[index];
                  break;
                case 'last name':
                  contactData.lastName = values[index];
                  break;
                case 'display name':
                  contactData.displayName = values[index];
                  break;
                case 'email':
                  contactData.email = values[index];
                  break;
                case 'phone':
                  contactData.phone = values[index];
                  break;
                case 'mobile':
                  contactData.mobile = values[index];
                  break;
                case 'whatsapp':
                  contactData.whatsapp = values[index];
                  break;
                case 'company':
                  contactData.company = values[index];
                  break;
                case 'business type':
                  contactData.businessType = values[index];
                  break;
                case 'status':
                  contactData.status = values[index];
                  break;
                case 'customer segment':
                  contactData.customerSegment = values[index];
                  break;
                case 'total purchases (₹)':
                  contactData.totalPurchases = parseInt(values[index]) || 0;
                  break;
                case 'total orders':
                  contactData.totalOrders = parseInt(values[index]) || 0;
                  break;
                case 'outstanding amount (₹)':
                  contactData.outstandingAmount = parseInt(values[index]) || 0;
                  break;
                case 'loyalty points':
                  contactData.loyaltyPoints = parseInt(values[index]) || 0;
                  break;
                case 'tags':
                  contactData.tags = values[index].split(';').map(tag => tag.trim()).filter(tag => tag);
                  break;
                case 'notes':
                  contactData.notes = values[index];
                  break;
                default:
                  contactData[header] = values[index];
              }
            }
          });
          
          if (contactData.firstName || contactData.company) {
            importedContacts.push(normalizeContact(contactData));
          }
        }
        
        if (importedContacts.length > 0) {
          setContacts(prev => [...prev, ...importedContacts]);
          alert(`Successfully imported ${importedContacts.length} contacts!`);
        } else {
          alert('No valid contacts found in the file.');
        }
      } catch (error) {
        console.error('Error importing CSV:', error);
        alert('Error importing file. Please check the format and try again.');
      }
    };
    
    reader.readAsText(file);
    event.target.value = ''; // Reset file input
    setShowImportModal(false);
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

  const getSegmentColor = (segment) => {
    const colors = {
      'Premium': 'bg-purple-100 text-purple-800',
      'Standard': 'bg-blue-100 text-blue-800',
      'Basic': 'bg-gray-100 text-gray-800'
    };
    return colors[segment] || 'bg-gray-100 text-gray-800';
  };

  const getStatusColor = (status) => {
    const colors = {
      'Active': 'bg-green-100 text-green-800',
      'Inactive': 'bg-gray-100 text-gray-800',
      'Lead': 'bg-yellow-100 text-yellow-800',
      'Prospect': 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // CRM Analytics Data with safe defaults
  const crmMetrics = {
    totalContacts: contacts.length,
    activeContacts: contacts.filter(c => c.status === 'Active').length,
    premiumContacts: contacts.filter(c => c.customerSegment === 'Premium').length,
    totalRevenue: contacts.reduce((sum, c) => sum + (c.totalPurchases || 0), 0),
    totalOutstanding: contacts.reduce((sum, c) => sum + (c.outstandingAmount || 0), 0),
    loyaltyMembers: contacts.filter(c => c.loyaltyMember).length,
    upiUsers: contacts.filter(c => c.preferredPaymentMode === 'UPI').length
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
              onClick={exportToCSV}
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
              onClick={exportContactSummary}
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
                <p>CSV export includes all contact data with proper formatting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Import Modal Component
  const ImportModal = ({ onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-xl font-semibold">Import Contacts</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-3">
            <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-lg">
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-2">Upload CSV File</p>
              <p className="text-xs text-gray-500 mb-4">Supported format: CSV with contact data</p>
              <input
                type="file"
                accept=".csv"
                onChange={handleImport}
                className="hidden"
                id="csv-upload"
              />
              <label
                htmlFor="csv-upload"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
              >
                Choose File
              </label>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="h-5 w-5 text-yellow-600 mt-0.5">⚠️</div>
              <div className="text-sm text-yellow-800">
                <p className="font-medium">Import Guidelines</p>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>CSV should have headers matching our export format</li>
                  <li>First Name or Company is required</li>
                  <li>Existing contacts will be preserved</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Add the Activity icon component
  const Activity = (props) => (
    <svg
      {...props}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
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

  // Contact Form Component
  const ContactForm = ({ contact, onSave, onCancel }) => {
    const [formData, setFormData] = useState(() => {
      const baseData = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        mobile: '',
        whatsapp: '',
        alternatePhone: '',
        company: '',
        title: 'Owner',
        department: 'Management',
        businessType: 'General Store',
        address: '',
        area: '',
        city: '',
        state: '',
        pincode: '',
        country: 'India',
        gstNumber: '',
        panNumber: '',
        aadharNumber: '',
        businessLicense: '',
        birthday: '',
        anniversary: '',
        joiningDate: new Date().toISOString().split('T')[0],
        source: 'Walk-in',
        referredBy: '',
        tags: [],
        notes: '',
        preferredContact: 'WhatsApp',
        preferredLanguage: 'Hindi',
        status: 'Active',
        customerSegment: 'Standard',
        creditLimit: 0,
        outstandingAmount: 0,
        paymentTerms: '30 days',
        preferredPaymentMode: 'UPI',
        loyaltyMember: false,
        loyaltyPoints: 0
      };
      
      return contact ? normalizeContact(contact) : baseData;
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

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">
              {contact ? 'Edit Contact' : 'Add New Contact'}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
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

            {/* Customer Details */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Customer Details</h4>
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Customer Segment</label>
                  <select
                    value={formData.customerSegment}
                    onChange={(e) => setFormData({...formData, customerSegment: e.target.value})}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Payment</label>
                  <select
                    value={formData.preferredPaymentMode}
                    onChange={(e) => setFormData({...formData, preferredPaymentMode: e.target.value})}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {paymentModes.map(mode => (
                      <option key={mode} value={mode}>{mode}</option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.loyaltyMember}
                    onChange={(e) => setFormData({...formData, loyaltyMember: e.target.checked})}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label className="ml-2 text-sm font-medium text-gray-700">Loyalty Member</label>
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

            {/* Notes */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Notes</h4>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add any notes about this contact..."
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
                <span>{contact ? 'Update Contact' : 'Add Contact'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Enhanced Contact Card Component with safe data access
  const ContactCard = ({ contact }) => {
    const safeContact = normalizeContact(contact);
    
    return (
      <div className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow bg-white">
        <div className="flex items-center space-x-3">
          <div>
            <div className="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
              {safeContact.firstName?.[0] || '?'}{safeContact.lastName?.[0] || ''}
            </div>
          </div>
          <div className="flex w-full items-start justify-between">
            <div className="flex flex-col items-start">
              <h4 className="font-semibold text-gray-900 truncate">
                {safeContact.displayName || 'Unnamed Contact'}
              </h4>
              <p className="text-sm text-gray-500 truncate">{safeContact.company || 'No Company'}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(safeContact.status)}`}>
                  {safeContact.status || 'Unknown'}
                </span>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSegmentColor(safeContact.customerSegment)}`}>
                  {safeContact.customerSegment || 'Unknown'}
                </span>
              </div>
            </div>
            <div className='flex flex-col items-end'>
              <p className="font-semibold text-gray-900">{formatIndianCurrency(safeContact.totalPurchases)}</p>
              <p className="text-sm text-gray-500">Total Value</p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Phone size={14} className="mr-1" />
              <span>{safeContact.phone || 'No Phone'}</span>
            </div>
            <div className="flex items-center">
              <MapPin size={14} className="mr-1" />
              <span>{safeContact.businessType || 'Unknown'}</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setSelectedContact(safeContact)}
              className="text-blue-600 hover:text-blue-900 p-1" 
              title="View Contact"
            >
              <Eye size={16} />
            </button>
            <button 
              onClick={() => {
                setEditingContact(safeContact);
                setShowAddContact(true);
              }}
              className="text-green-600 hover:text-green-900 p-1" 
              title="Edit Contact"
            >
              <Edit size={16} />
            </button>
            <button 
              onClick={() => deleteContact(safeContact.id)}
              className="text-red-600 hover:text-red-900 p-1" 
              title="Delete Contact"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Contact Detail Modal Component
  const ContactDetailModal = ({ contact, onClose, onEdit }) => {
    const safeContact = normalizeContact(contact);
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-xl font-semibold">Contact Details - {safeContact.displayName}</h3>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  onEdit(safeContact);
                  onClose();
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Edit Contact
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
            {/* Personal Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <p className="text-sm text-gray-900">{safeContact.displayName || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <p className="text-sm text-gray-900">{safeContact.phone || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-sm text-gray-900">{safeContact.email || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mobile</label>
                  <p className="text-sm text-gray-900">{safeContact.mobile || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label>
                  <p className="text-sm text-gray-900">{safeContact.whatsapp || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(safeContact.status)}`}>
                    {safeContact.status || 'Unknown'}
                  </span>
                </div>
              </div>
            </div>

            {/* Business Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Business Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <p className="text-sm text-gray-900">{safeContact.company || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Business Type</label>
                  <p className="text-sm text-gray-900">{safeContact.businessType || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">GST Number</label>
                  <p className="text-sm text-gray-900">{safeContact.gstNumber || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <p className="text-sm text-gray-900">{safeContact.address || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Area</label>
                  <p className="text-sm text-gray-900">{safeContact.area || 'Not provided'}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <p className="text-sm text-gray-900">{safeContact.city || 'Not provided'}</p>
                </div>
              </div>
            </div>

            {/* Financial Information */}
            <div>
              <h4 className="text-lg font-medium text-gray-900 mb-4">Financial Information</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Total Purchases</p>
                  <p className="text-lg font-semibold text-green-600">{formatIndianCurrency(safeContact.totalPurchases)}</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-lg font-semibold text-blue-600">{safeContact.totalOrders || 0}</p>
                </div>
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <p className="text-sm text-gray-600">Outstanding</p>
                  <p className="text-lg font-semibold text-red-600">{formatIndianCurrency(safeContact.outstandingAmount)}</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-gray-600">Loyalty Points</p>
                  <p className="text-lg font-semibold text-yellow-600">{safeContact.loyaltyPoints || 0}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            {safeContact.tags && safeContact.tags.length > 0 && (
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {safeContact.tags.map((tag, index) => (
                    <span key={index} className="inline-flex px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            {safeContact.notes && (
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Notes</h4>
                <p className="text-sm text-gray-700 bg-gray-50 p-4 rounded-lg">{safeContact.notes}</p>
              </div>
            )}
          </div>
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
            <h1 className="text-2xl font-bold text-gray-800">Retail Contact Management</h1>
            <p className="text-gray-600">Manage retail contacts from small shops to supermarkets</p>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setShowImportModal(true)}
              className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Upload size={16} />
              <span>Import</span>
            </button>
            <button 
              onClick={() => setShowExportModal(true)}
              className="flex items-center space-x-2 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <Download size={16} />
              <span>Export</span>
            </button>
            <button 
              onClick={() => setShowAddContact(true)}
              className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus size={16} />
              <span>Add Contact</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-4 flex space-x-8 border-b border-gray-200">
          <button
            onClick={() => setActiveView('cards')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeView === 'cards' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Cards View
          </button>
          <button
            onClick={() => setActiveView('table')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeView === 'table' 
                ? 'border-blue-500 text-blue-600' 
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Table View
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {/* Total Contacts Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Total Contacts</p>
              <h3 className="text-2xl font-bold text-gray-800">{crmMetrics.totalContacts}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">Active: {crmMetrics.activeContacts}</span>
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
                <span className="text-xs text-gray-500">From all customers</span>
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <IndianRupee className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>

        {/* Premium Contacts Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">Premium Contacts</p>
              <h3 className="text-2xl font-bold text-gray-800">{crmMetrics.premiumContacts}</h3>
              <div className="flex items-center mt-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mr-2"></div>
                <span className="text-xs text-gray-500">High value customers</span>
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <Star className="w-5 h-5 text-purple-600" />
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
                <span className="text-xs text-gray-500">Pending payments</span>
              </div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions Bar */}
      {bulkSelected.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="text-blue-800 font-medium">{bulkSelected.length} contacts selected</span>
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
                  onClick={() => deleteContacts(bulkSelected)}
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

      {/* Search and Filters Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterBusinessType}
              onChange={(e) => setFilterBusinessType(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {businessTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <select
              value={filterSegment}
              onChange={(e) => setFilterSegment(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {segments.map(segment => (
                <option key={segment} value={segment}>{segment}</option>
              ))}
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Contacts Display */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Contacts ({filteredContacts.length})</h3>
          {filteredContacts.length > 0 && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={bulkSelected.length === filteredContacts.length && filteredContacts.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-600">Select All</span>
            </div>
          )}
        </div>

        {filteredContacts.length === 0 ? (
          <div className="text-center py-12">
            <Users className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No contacts found</h3>
            <p className="text-gray-600 mb-6">Try adjusting your search or filters</p>
            <button 
              onClick={() => setShowAddContact(true)}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add Your First Contact
            </button>
          </div>
        ) : activeView === 'cards' ? (
          <div className="max-h-96 overflow-y-auto pr-2">
            <div className="grid grid-cols-1 gap-4">
              {filteredContacts.map((contact) => (
                <ContactCard key={contact.id} contact={contact} />
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      checked={bulkSelected.length === filteredContacts.length && filteredContacts.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Business</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purchases</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredContacts.map((contact) => {
                  const safeContact = normalizeContact(contact);
                  return (
                    <tr key={safeContact.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={bulkSelected.includes(safeContact.id)}
                          onChange={() => handleBulkSelect(safeContact.id)}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                            {safeContact.firstName?.[0] || '?'}{safeContact.lastName?.[0] || ''}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{safeContact.displayName}</div>
                            <div className="text-sm text-gray-500">{safeContact.phone || 'No Phone'}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{safeContact.company || 'No Company'}</div>
                        <div className="text-sm text-gray-500">{safeContact.businessType || 'Unknown'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{safeContact.area || 'No Area'}</div>
                        <div className="text-sm text-gray-500">{safeContact.city || 'No City'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{formatIndianCurrency(safeContact.totalPurchases)}</div>
                        <div className="text-sm text-gray-500">{safeContact.totalOrders || 0} orders</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex flex-col space-y-1">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(safeContact.status)}`}>
                            {safeContact.status || 'Unknown'}
                          </span>
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getSegmentColor(safeContact.customerSegment)}`}>
                            {safeContact.customerSegment || 'Unknown'}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => setSelectedContact(safeContact)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => {
                              setEditingContact(safeContact);
                              setShowAddContact(true);
                            }}
                            className="text-green-600 hover:text-green-900"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => deleteContact(safeContact.id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      {showAddContact && (
        <ContactForm
          contact={editingContact}
          onSave={(data) => {
            if (editingContact) {
              updateContact(editingContact.id, data);
            } else {
              addContact(data);
            }
            setShowAddContact(false);
            setEditingContact(null);
          }}
          onCancel={() => {
            setShowAddContact(false);
            setEditingContact(null);
          }}
        />
      )}

      {selectedContact && !showAddContact && (
        <ContactDetailModal
          contact={selectedContact}
          onClose={() => setSelectedContact(null)}
          onEdit={(contact) => {
            setEditingContact(contact);
            setShowAddContact(true);
          }}
        />
      )}

      {/* Export Modal */}
      {showExportModal && (
        <ExportModal onClose={() => setShowExportModal(false)} />
      )}

      {/* Import Modal */}
      {showImportModal && (
        <ImportModal onClose={() => setShowImportModal(false)} />
      )}

      {/* Export Progress */}
      {isExporting && <ExportProgress />}
    </div>
  );
};

export default IndianRetailContactManagement;