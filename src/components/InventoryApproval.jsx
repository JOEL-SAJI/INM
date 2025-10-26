import React, { useState } from 'react';
import { Search, Save, Package, CheckCircle } from 'lucide-react';

const InventoryApprovalPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [savedMessage, setSavedMessage] = useState('');
  
  const [requests, setRequests] = useState([
    {
      id: 1,
      productName: 'Wireless Mouse',
      quantity: 50,
      warehouseCode: 'WH-001',
      accountCode: 'ACC-2024-100',
      dimension: '12x8x4 cm',
      inStock: true
    },
    {
      id: 2,
      productName: 'USB-C Cable',
      quantity: 200,
      warehouseCode: 'WH-002',
      accountCode: 'ACC-2024-101',
      dimension: '100 cm',
      inStock: false
    },
    {
      id: 3,
      productName: 'Laptop Stand',
      quantity: 30,
      warehouseCode: 'WH-001',
      accountCode: 'ACC-2024-102',
      dimension: '25x20x15 cm',
      inStock: true
    },
    {
      id: 4,
      productName: 'Mechanical Keyboard',
      quantity: 75,
      warehouseCode: 'WH-003',
      accountCode: 'ACC-2024-103',
      dimension: '44x13x4 cm',
      inStock: false
    },
    {
      id: 5,
      productName: 'Webcam HD',
      quantity: 40,
      warehouseCode: 'WH-002',
      accountCode: 'ACC-2024-104',
      dimension: '8x8x6 cm',
      inStock: true
    }
  ]);

  const handleInputChange = (id, field, value) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, [field]: value } : req
    ));
    setSavedMessage('');
  };

  const handleCheckboxChange = (id) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, inStock: !req.inStock } : req
    ));
    setSavedMessage('');
  };

  const handleSaveChanges = () => {
    setSavedMessage('Changes saved successfully!');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const filteredRequests = requests.filter(req =>
    req.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.warehouseCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.accountCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              Inventory Request Management
            </h1>
          </div>
          <p className="text-gray-600 ml-11">Review and approve inventory requests</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by product name, warehouse code, or account code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Product Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Quantity</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Warehouse Code</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Account Code</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Dimension</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold">In Stock / Approve</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                      No requests found matching your search.
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((request, index) => (
                    <tr 
                      key={request.id} 
                      className={`hover:bg-indigo-50 transition-colors ${
                        index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                      }`}
                    >
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={request.productName}
                          onChange={(e) => handleInputChange(request.id, 'productName', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="number"
                          value={request.quantity}
                          onChange={(e) => handleInputChange(request.id, 'quantity', parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={request.warehouseCode}
                          onChange={(e) => handleInputChange(request.id, 'warehouseCode', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={request.accountCode}
                          onChange={(e) => handleInputChange(request.id, 'accountCode', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <input
                          type="text"
                          value={request.dimension}
                          onChange={(e) => handleInputChange(request.id, 'dimension', e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={request.inStock}
                              onChange={() => handleCheckboxChange(request.id)}
                              className="sr-only peer"
                            />
                            <div className={`w-11 h-6 rounded-full peer peer-focus:ring-4 peer-focus:ring-indigo-300 ${
                              request.inStock ? 'bg-indigo-600' : 'bg-gray-300'
                            } peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all`}></div>
                          </label>
                          {request.inStock && (
                            <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Save Button */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                Showing {filteredRequests.length} of {requests.length} requests
              </div>
              <div className="flex items-center gap-4">
                {savedMessage && (
                  <div className="flex items-center gap-2 text-green-600 text-sm font-medium">
                    <CheckCircle className="w-5 h-5" />
                    {savedMessage}
                  </div>
                )}
                <button
                  onClick={handleSaveChanges}
                  className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg font-medium"
                >
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryApprovalPage;