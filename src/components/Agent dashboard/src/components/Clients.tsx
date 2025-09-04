import React, { useRef, useState } from 'react';
import { Users, FileText, Link as LinkIcon, TrendingUp } from 'lucide-react';
import { mockClients, properties, mockContracts } from '../data/mockData';

const Clients: React.FC = () => {
  // Simple insights: count properties per client
  const clientPropertyCounts: Record<string, number> = mockClients.reduce((acc, c) => {
    acc[c.id] = c.propertyIds.length;
    return acc;
  }, {} as Record<string, number>);

  const [contracts, setContracts] = useState(mockContracts);
  const [showUploader, setShowUploader] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');
  const [selectedFileName, setSelectedFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const triggerFile = () => fileInputRef.current?.click();
  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setSelectedFileName(file.name);
  };

  const onSaveAgreement = () => {
    if (!selectedClientId || !selectedFileName) return;
    const newContract = {
      id: `ct_${Date.now()}`,
      clientId: selectedClientId,
      propertyId: selectedPropertyId || undefined,
      name: selectedFileName,
      uploadDate: new Date().toISOString().slice(0, 10),
    };
    setContracts(prev => [newContract, ...prev]);
    setSelectedClientId('');
    setSelectedPropertyId('');
    setSelectedFileName('');
    setShowUploader(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-3xl font-bold text-gray-900 flex items-center"><Users className="w-7 h-7 mr-2"/> Client Profiles</h2>
        <p className="text-gray-600 mb-6 text-base">Maintain details of property owners.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockClients.map(client => (
            <div key={client.id} className="border border-gray-200 rounded-xl p-4 bg-white text-gray-900">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-black">{client.name}</p>
                  <p className="text-sm text-black/80">{client.email}</p>
                  <p className="text-sm text-black/80">{client.phone}</p>
                </div>
                <div className="text-[12px] font-semibold rounded-full px-3 py-1 text-white bg-[#0056D2] shadow-sm">{clientPropertyCounts[client.id]} properties</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center"><LinkIcon className="w-6 h-6 mr-2"/> Property-to-Client Mapping</h2>
        </div>
        <p className="text-gray-600 mb-6 text-base">See which property belongs to which client.</p>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm table-auto border-collapse">
            <colgroup>
              <col style={{ width: '60%' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '15%' }} />
            </colgroup>
            <thead className="bg-gray-50">
              <tr className="text-left text-gray-700">
                <th className="px-6 py-3 font-semibold w-1/2">Property</th>
                <th className="px-6 py-3 font-semibold w-1/4">Client</th>
                <th className="px-6 py-3 font-semibold w-1/4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {properties.map(p => {
                const owner = mockClients.find(c => c.propertyIds.includes(p.id));
                return (
                  <tr key={p.id} className="align-middle hover:bg-gray-50">
                    <td className="px-6 py-3 whitespace-normal">{p.title}</td>
                    <td className="px-6 py-3 whitespace-nowrap">{owner ? owner.name : '—'}</td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        p.status === 'Available' ? 'bg-green-100 text-green-800' :
                        p.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>{p.status}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center"><FileText className="w-6 h-6 mr-2"/> Contracts / Agreements</h2>
          <button onClick={() => setShowUploader(true)} className="px-4 py-2 rounded-2xl bg-[#0056D2] text-white hover:bg-[#0042A3]">Upload Document</button>
        </div>
        <p className="text-gray-600 mb-6 text-base">Upload and manage client-agent agreements.</p>
        {showUploader && (
          <div className="mb-4 p-4 border rounded-lg bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <select value={selectedClientId} onChange={(e) => setSelectedClientId(e.target.value)} className="px-3 py-2 border rounded">
                <option value="">Select Client</option>
                {mockClients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <select value={selectedPropertyId} onChange={(e) => setSelectedPropertyId(e.target.value)} className="px-3 py-2 border rounded">
                <option value="">Optional: Link Property</option>
                {properties.map(p => (
                  <option key={p.id} value={p.id}>{p.title}</option>
                ))}
              </select>
              <div className="flex items-center">
                <input ref={fileInputRef} type="file" onChange={onFileChange} className="hidden" />
                <button type="button" onClick={triggerFile} className="px-3 py-2 rounded text-white bg-[#0056D2] hover:bg-[#0042A3] shadow-sm">Choose File</button>
                <span className="ml-3 text-sm text-gray-700 truncate">{selectedFileName || 'No file chosen'}</span>
              </div>
            </div>
            <div
              className="mt-4 border-2 border-dashed rounded-lg p-6 text-center text-sm text-gray-600 hover:bg-gray-100"
              onDragOver={(e) => { e.preventDefault(); }}
              onDrop={(e) => { e.preventDefault(); const file = e.dataTransfer.files?.[0]; if (file) setSelectedFileName(file.name); }}
            >
              Drag & drop a document here, or use Choose File.
            </div>
            <div className="mt-3 flex gap-3">
              <button type="button" onClick={() => setShowUploader(false)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200">Cancel</button>
              <button type="button" disabled={!selectedClientId || !selectedFileName} onClick={onSaveAgreement} className="px-4 py-2 bg-[#0056D2] text-white rounded disabled:opacity-50 hover:bg-[#0042A3]">Save Agreement</button>
            </div>
          </div>
        )}
        <div className="space-y-2">
          {contracts.map(ct => {
            const client = mockClients.find(c => c.id === ct.clientId);
            const prop = properties.find(p => p.id === ct.propertyId);
            return (
              <div key={ct.id} className="p-4 bg-gray-50 rounded-lg border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{ct.name}</p>
                    <p className="text-sm text-gray-600">{client?.name} {prop ? `• ${prop.title}` : ''}</p>
                  </div>
                  <span className="text-xs text-gray-500">{ct.uploadDate}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center"><TrendingUp className="w-6 h-6 mr-2"/> Client Insights</h2>
        <p className="text-gray-600 mb-6 text-base">Which client’s listings perform best (views, inquiries).</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {mockClients.map(c => (
            <div key={c.id} className="p-4 border border-gray-200 rounded-xl bg-white">
              <p className="font-semibold text-gray-900">{c.name}</p>
              <p className="text-sm text-gray-600">Listings: {clientPropertyCounts[c.id]}</p>
              <p className="text-xs text-gray-500">Insights placeholder (views/inquiries)</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Clients;
