import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Building, Users, Calendar, MessageCircle, ChevronDown, ChevronRight, Eye, EyeOff, Home } from 'lucide-react';
import { mockAgent, mockVisits, mockMessages, mockCommissions, mockNotifications } from '../data/mockData';
import { usePropertyContext } from '../context/PropertyContext';

const Dashboard: React.FC = () => {
  const { properties } = usePropertyContext();
  const [showVisitModal, setShowVisitModal] = useState(false);
  const [collapsedSections, setCollapsedSections] = useState({
    stats: false,
    properties: false,
    activities: false,
    quickActions: false
  });

  const toggleSection = (section: keyof typeof collapsedSections) => {
    setCollapsedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Calculate property counts based on status
  const availableProperties = properties.filter(p => p.status === 'Available').length;
  const soldProperties = properties.filter(p => p.status === 'Sold').length;
  const pendingProperties = properties.filter(p => p.status === 'Pending').length;

  return (
    <div className="space-y-6">
      {/* Welcome banner with right-aligned stat cards */}
      <div className="rounded-xl shadow-sm p-6 md:p-7 lg:p-8 bg-gradient-to-r from-[#2B256D] to-[#4A3F8C] text-white flex items-center justify-between min-h-[120px]">
        <div className="pr-4">
          <h1 className="text-2xl font-bold text-white drop-shadow-sm">Welcome back, Suresh!</h1>
          <p className="text-white/90 drop-shadow-sm">Here's what's happening with your properties today</p>
        </div>
        <div className="flex items-stretch gap-4 ml-4">
          <div className="rounded-xl px-5 py-4 bg-white text-center min-w-[170px] flex flex-col items-center justify-center shadow-sm">
            <div className="text-3xl font-extrabold text-gray-900">₹ 5,000</div>
            <div className="text-sm font-medium text-gray-700">Total Earnings</div>
          </div>
          <div className="rounded-xl px-5 py-4 bg-white text-center min-w-[170px] flex flex-col items-center justify-center shadow-sm">
            <div className="flex items-center justify-center gap-2">
              <Home className="w-6 h-6 text-[#0056D2]" />
              <span className="text-3xl font-extrabold text-gray-900">{properties.length}</span>
            </div>
            <div className="text-sm font-medium text-gray-700">Properties</div>
          </div>
        </div>
      </div>

      {/* Stats Grid - Collapsible */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Performance Statistics</h2>
          <button
            onClick={() => toggleSection('stats')}
            className="flex items-center space-x-2 text-[#0056D2] hover:text-[#0042A3] transition-colors"
          >
            {collapsedSections.stats ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span className="text-sm font-medium">
              {collapsedSections.stats ? 'Show' : 'Hide'}
            </span>
          </button>
        </div>
        {!collapsedSections.stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-r from-[#2B256D]/10 to-[#2B256D]/20 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#2B256D] text-sm font-medium">Total Properties</p>
                  <p className="text-3xl font-bold text-[#2B256D]">{properties.length}</p>
                  <p className="text-[#2B256D] text-sm">+{properties.length - 3} from last month</p>
                </div>
                <div className="w-12 h-12 bg-[#2B256D]/20 rounded-full flex items-center justify-center">
                  <Building className="w-6 h-6 text-[#2B256D]" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-600 text-sm font-medium">Available Properties</p>
                  <p className="text-3xl font-bold text-green-900">{availableProperties}</p>
                  <p className="text-green-600 text-sm">+{availableProperties - 1} from last month</p>
                </div>
                <div className="w-12 h-12 bg-green-200 rounded-full flex items-center justify-center">
                  <Building className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-600 text-sm font-medium">Sold Properties</p>
                  <p className="text-3xl font-bold text-blue-900">{soldProperties}</p>
                  <p className="text-blue-600 text-sm">+{soldProperties - 1} from last month</p>
                </div>
                <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                  <Building className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-6 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-600 text-sm font-medium">Pending Properties</p>
                  <p className="text-3xl font-bold text-yellow-900">{pendingProperties}</p>
                  <p className="text-yellow-600 text-sm">+{pendingProperties - 1} from last month</p>
                </div>
                <div className="w-12 h-12 bg-yellow-200 rounded-full flex items-center justify-center">
                  <Building className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recent Properties - Collapsible */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Properties</h2>
          <div className="ml-auto flex items-center gap-3">
            <button className="px-4 py-2 rounded-2xl bg-[#2B256D] text-white hover:bg-[#4A3F8C]">Add Property</button>
          <button
            onClick={() => toggleSection('properties')}
            className="flex items-center space-x-2 text-[#2B256D] hover:text-[#4A3F8C] transition-colors"
          >
            {collapsedSections.properties ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span className="text-sm font-medium">
              {collapsedSections.properties ? 'Expand' : 'Collapse'}
            </span>
          </button>
          </div>
        </div>
        {!collapsedSections.properties && (
          <div className="space-y-4">
            {properties.slice(0, 3).map((property) => (
              <div key={property.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-4">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div>
                    <h3 className="font-medium text-gray-900">{property.title}</h3>
                    <p className="text-sm text-gray-600">{property.location}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-lg font-semibold text-[#0056D2]">{property.price}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    property.status === 'Available' ? 'bg-green-100 text-green-800' :
                    property.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {property.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-2xl bg-[#0056D2] text-white hover:bg-[#0042A3]">Add New Property</button>
            <button className="px-4 py-2 rounded-2xl bg-[#0056D2] text-white hover:bg-[#0042A3]" onClick={() => setShowVisitModal(true)}>Schedule Visit</button>
            <button className="px-4 py-2 rounded-2xl bg-[#0056D2] text-white hover:bg-[#0042A3]">Send Message</button>
          </div>
        </div>
      </div>

      {/* Schedule Visit Modal */}
      {showVisitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Schedule Visit</h3>
              <button className="text-gray-500 hover:text-gray-700" onClick={() => setShowVisitModal(false)}>✕</button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Client Name</label>
                <input className="w-full border rounded px-3 py-2" placeholder="Enter client name" />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Property</label>
                <select className="w-full border rounded px-3 py-2">
                  {properties.map(p => <option key={p.id}>{p.title}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Date</label>
                  <input type="date" className="w-full border rounded px-3 py-2" />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Time</label>
                  <input type="time" className="w-full border rounded px-3 py-2" />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button className="px-4 py-2 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200" onClick={() => setShowVisitModal(false)}>Cancel</button>
              <button className="px-4 py-2 rounded-2xl bg-[#2B256D] text-white hover:bg-[#4A3F8C]" onClick={() => setShowVisitModal(false)}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Recent Activities - Collapsible */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">Recent Activities</h2>
          <button
            onClick={() => toggleSection('activities')}
            className="flex items-center space-x-2 text-[#2B256D] hover:text-[#4A3F8C] transition-colors"
          >
            {collapsedSections.activities ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span className="text-sm font-medium">
              {collapsedSections.activities ? 'Expand' : 'Collapse'}
            </span>
          </button>
        </div>
        {!collapsedSections.activities && (
          <div className="space-y-4">
            {properties.length > 3 && (
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-[#2B256D] rounded-full"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">New property added</p>
                  <p className="text-xs text-gray-600">{properties[0]?.title}</p>
                </div>
                <span className="text-xs text-gray-500 ml-auto">Just now</span>
              </div>
            )}
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Property sold</p>
                <p className="text-xs text-gray-600">Commercial Plot in Cyber City</p>
              </div>
              <span className="text-xs text-gray-500 ml-auto">1 day ago</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Visit scheduled</p>
                <p className="text-xs text-gray-600">Independent Villa in Whitefield</p>
              </div>
              <span className="text-xs text-gray-500 ml-auto">2 days ago</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;