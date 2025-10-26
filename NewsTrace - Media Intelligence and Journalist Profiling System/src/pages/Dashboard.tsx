import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import Footer from '../components/Footer';
import JournalistCard from '../components/JournalistCard';
import DataTable from '../components/DataTable';
import { Loader2, Users, Globe, Calendar } from 'lucide-react';

interface Journalist {
  id: string;
  name: string;
  role: string;
  beat: string;
  latestArticle: string;
  publicationDate: string;
  section: string;
  email?: string;
  twitter?: string;
  topics: string[];
}

const Dashboard: React.FC = () => {
  const location = useLocation();
  const outlet = location.state?.outlet || 'News Outlet';
  const [isLoading, setIsLoading] = useState(true);
  const [journalists, setJournalists] = useState<Journalist[]>([]);
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      
      try {
        // Simulate API call with mock data
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        const mockJournalists: Journalist[] = [
          {
            id: '1',
            name: 'Sarah Johnson',
            role: 'Senior Political Reporter',
            beat: 'Politics',
            latestArticle: 'Congressional Budget Negotiations Reach Critical Phase',
            publicationDate: '2025-01-15',
            section: 'Politics',
            email: 'sarah.johnson@example.com',
            twitter: 'https://twitter.com/sarahjohnson',
            topics: ['Politics', 'Congress', 'Budget', 'Government']
          },
          {
            id: '2',
            name: 'Michael Chen',
            role: 'Technology Correspondent',
            beat: 'Technology',
            latestArticle: 'AI Regulation Framework Proposed by Tech Giants',
            publicationDate: '2025-01-14',
            section: 'Technology',
            email: 'michael.chen@example.com',
            topics: ['Technology', 'AI', 'Regulation', 'Innovation']
          },
          {
            id: '3',
            name: 'Emily Rodriguez',
            role: 'Health Reporter',
            beat: 'Health & Medicine',
            latestArticle: 'New Cancer Treatment Shows Promising Results in Clinical Trials',
            publicationDate: '2025-01-13',
            section: 'Health',
            topics: ['Health', 'Medicine', 'Cancer', 'Clinical Trials']
          },
          {
            id: '4',
            name: 'David Thompson',
            role: 'Business Editor',
            beat: 'Business & Finance',
            latestArticle: 'Market Volatility Continues Amid Economic Uncertainty',
            publicationDate: '2025-01-12',
            section: 'Business',
            topics: ['Business', 'Finance', 'Markets', 'Economy']
          },
          {
            id: '5',
            name: 'Lisa Park',
            role: 'Environmental Reporter',
            beat: 'Environment & Climate',
            latestArticle: 'Climate Summit Reaches Historic Agreement on Carbon Emissions',
            publicationDate: '2025-01-11',
            section: 'Environment',
            topics: ['Environment', 'Climate', 'Sustainability', 'Policy']
          },
          {
            id: '6',
            name: 'James Wilson',
            role: 'Sports Correspondent',
            beat: 'Sports',
            latestArticle: 'Championship Game Breaks Viewership Records',
            publicationDate: '2025-01-10',
            section: 'Sports',
            topics: ['Sports', 'Championship', 'Broadcasting', 'Records']
          }
        ];
        
        setJournalists(mockJournalists);
        toast.success(`Successfully analyzed ${outlet} - Found ${mockJournalists.length} journalists`);
      } catch (error) {
        toast.error('Failed to load journalist data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [outlet]);

  const handleExport = () => {
    const csvContent = [
      ['Name', 'Role', 'Beat', 'Latest Article', 'Publication Date', 'Section', 'Topics'].join(','),
      ...journalists.map(j => [
        j.name,
        j.role,
        j.beat,
        `"${j.latestArticle}"`,
        j.publicationDate,
        j.section,
        `"${j.topics.join('; ')}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${outlet.toLowerCase().replace(/\s+/g, '-')}-journalists.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    toast.success('Data exported successfully');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <main className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <Loader2 className="h-12 w-12 text-indigo-600 animate-spin mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-zinc-800 mb-2">Analyzing {outlet}</h2>
            <p className="text-slate-600">Detecting website, extracting journalists, and analyzing topics...</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-zinc-800 mb-2">{outlet} Analysis</h1>
            <p className="text-slate-600">Comprehensive journalist and topic analysis</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Users className="h-8 w-8 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-600">Total Journalists</p>
                  <p className="text-2xl font-bold text-zinc-800">{journalists.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Globe className="h-8 w-8 text-blue-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-600">Unique Topics</p>
                  <p className="text-2xl font-bold text-zinc-800">
                    {new Set(journalists.flatMap(j => j.topics)).size}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Calendar className="h-8 w-8 text-slate-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-600">Latest Update</p>
                  <p className="text-2xl font-bold text-zinc-800">Today</p>
                </div>
              </div>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-zinc-800">Journalist Directory</h2>
            <div className="flex rounded-lg border border-slate-300 overflow-hidden">
              <button
                onClick={() => setViewMode('cards')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Cards
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  viewMode === 'table'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Table
              </button>
            </div>
          </div>

          {/* Content */}
          {viewMode === 'cards' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {journalists.map((journalist, index) => (
                <motion.div
                  key={journalist.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <JournalistCard journalist={journalist} />
                </motion.div>
              ))}
            </div>
          ) : (
            <DataTable journalists={journalists} onExport={handleExport} />
          )}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;