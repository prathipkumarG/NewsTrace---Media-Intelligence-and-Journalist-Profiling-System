import React, { useState, useMemo } from 'react';
import { ChevronUp, ChevronDown, Download, Filter } from 'lucide-react';

interface Journalist {
  id: string;
  name: string;
  role: string;
  beat: string;
  latestArticle: string;
  publicationDate: string;
  section: string;
  topics: string[];
}

interface DataTableProps {
  journalists: Journalist[];
  onExport: () => void;
}

type SortField = 'name' | 'role' | 'beat' | 'publicationDate' | 'section';
type SortDirection = 'asc' | 'desc';

const DataTable: React.FC<DataTableProps> = ({ journalists, onExport }) => {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [filterSection, setFilterSection] = useState<string>('');
  const [filterBeat, setFilterBeat] = useState<string>('');

  const sections = useMemo(() => {
    const uniqueSections = [...new Set(journalists.map(j => j.section))];
    return uniqueSections.sort();
  }, [journalists]);

  const beats = useMemo(() => {
    const uniqueBeats = [...new Set(journalists.map(j => j.beat))];
    return uniqueBeats.sort();
  }, [journalists]);

  const filteredAndSortedJournalists = useMemo(() => {
    let filtered = journalists;

    if (filterSection) {
      filtered = filtered.filter(j => j.section === filterSection);
    }

    if (filterBeat) {
      filtered = filtered.filter(j => j.beat === filterBeat);
    }

    return filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (sortField === 'publicationDate') {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [journalists, sortField, sortDirection, filterSection, filterBeat]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ChevronUp className="h-4 w-4 text-slate-400" />;
    return sortDirection === 'asc' ? 
      <ChevronUp className="h-4 w-4 text-indigo-600" /> : 
      <ChevronDown className="h-4 w-4 text-indigo-600" />;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200">
      <div className="p-6 border-b border-slate-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="text-lg font-semibold text-zinc-800">Journalist Directory</h3>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <div className="flex gap-2">
              <select
                value={filterSection}
                onChange={(e) => setFilterSection(e.target.value)}
                className="text-sm border border-slate-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">All Sections</option>
                {sections.map(section => (
                  <option key={section} value={section}>{section}</option>
                ))}
              </select>
              
              <select
                value={filterBeat}
                onChange={(e) => setFilterBeat(e.target.value)}
                className="text-sm border border-slate-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">All Beats</option>
                {beats.map(beat => (
                  <option key={beat} value={beat}>{beat}</option>
                ))}
              </select>
            </div>
            
            <button
              onClick={onExport}
              className="inline-flex items-center px-3 py-1 border border-slate-300 rounded-md text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <Download className="h-4 w-4 mr-1" />
              Export CSV
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center space-x-1">
                  <span>Name</span>
                  <SortIcon field="name" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                onClick={() => handleSort('role')}
              >
                <div className="flex items-center space-x-1">
                  <span>Role</span>
                  <SortIcon field="role" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                onClick={() => handleSort('beat')}
              >
                <div className="flex items-center space-x-1">
                  <span>Beat</span>
                  <SortIcon field="beat" />
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Latest Article
              </th>
              <th 
                className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100"
                onClick={() => handleSort('publicationDate')}
              >
                <div className="flex items-center space-x-1">
                  <span>Date</span>
                  <SortIcon field="publicationDate" />
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Topics
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {filteredAndSortedJournalists.map((journalist) => (
              <tr key={journalist.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-zinc-800">{journalist.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-600">{journalist.role}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-indigo-600 font-medium">{journalist.beat}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-600 max-w-xs truncate">{journalist.latestArticle}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-slate-600">{journalist.publicationDate}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {journalist.topics.slice(0, 2).map((topic, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700"
                      >
                        {topic}
                      </span>
                    ))}
                    {journalist.topics.length > 2 && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                        +{journalist.topics.length - 2}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {filteredAndSortedJournalists.length === 0 && (
        <div className="text-center py-12">
          <Filter className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-500">No journalists found matching your filters.</p>
        </div>
      )}
    </div>
  );
};

export default DataTable;