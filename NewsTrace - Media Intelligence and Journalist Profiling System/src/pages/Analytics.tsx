import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TopicChart from '../components/TopicChart';
import NetworkGraph from '../components/NetworkGraph';
import { TrendingUp, Network, BarChart3 } from 'lucide-react';

const Analytics: React.FC = () => {
  const [topicData, setTopicData] = useState<Array<{
    topic: string;
    count: number;
    journalists: string[];
  }>>([]);

  const [networkData, setNetworkData] = useState<{
    journalists: Array<{
      id: string;
      name: string;
      topics: string[];
    }>;
    topics: string[];
  }>({ journalists: [], topics: [] });

  useEffect(() => {
    // Mock data for analytics
    const mockTopicData = [
      { topic: 'Politics', count: 8, journalists: ['Sarah Johnson', 'Mike Davis', 'Anna Wilson'] },
      { topic: 'Technology', count: 6, journalists: ['Michael Chen', 'Lisa Park', 'David Kim'] },
      { topic: 'Health', count: 5, journalists: ['Emily Rodriguez', 'Dr. Smith', 'Jane Doe'] },
      { topic: 'Business', count: 7, journalists: ['David Thompson', 'Maria Garcia', 'John Lee'] },
      { topic: 'Environment', count: 4, journalists: ['Lisa Park', 'Green Reporter', 'Eco Writer'] },
      { topic: 'Sports', count: 3, journalists: ['James Wilson', 'Sports Guy', 'Game Reporter'] },
      { topic: 'Education', count: 3, journalists: ['Teacher Reporter', 'School Writer', 'Ed News'] },
      { topic: 'Economy', count: 5, journalists: ['Economic Writer', 'Money Reporter', 'Finance Guy'] }
    ];

    const mockNetworkData = {
      journalists: [
        { id: '1', name: 'Sarah Johnson', topics: ['Politics', 'Government', 'Elections'] },
        { id: '2', name: 'Michael Chen', topics: ['Technology', 'AI', 'Innovation'] },
        { id: '3', name: 'Emily Rodriguez', topics: ['Health', 'Medicine', 'Healthcare'] },
        { id: '4', name: 'David Thompson', topics: ['Business', 'Finance', 'Economy'] },
        { id: '5', name: 'Lisa Park', topics: ['Environment', 'Climate', 'Sustainability'] },
        { id: '6', name: 'James Wilson', topics: ['Sports', 'Athletics', 'Competition'] }
      ],
      topics: ['Politics', 'Technology', 'Health', 'Business', 'Environment', 'Sports', 'Government', 'AI', 'Medicine', 'Finance']
    };

    setTopicData(mockTopicData);
    setNetworkData(mockNetworkData);
  }, []);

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
            <h1 className="text-3xl font-bold text-zinc-800 mb-2">Analytics Dashboard</h1>
            <p className="text-slate-600">Comprehensive insights into journalist networks and topic relationships</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-8 w-8 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-600">Active Topics</p>
                  <p className="text-2xl font-bold text-zinc-800">{topicData.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Network className="h-8 w-8 text-blue-500" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-600">Network Connections</p>
                  <p className="text-2xl font-bold text-zinc-800">
                    {networkData.journalists.reduce((acc, j) => acc + j.topics.length, 0)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <BarChart3 className="h-8 w-8 text-slate-400" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-slate-600">Avg Topics/Journalist</p>
                  <p className="text-2xl font-bold text-zinc-800">
                    {networkData.journalists.length > 0 
                      ? Math.round(networkData.journalists.reduce((acc, j) => acc + j.topics.length, 0) / networkData.journalists.length * 10) / 10
                      : 0
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <TopicChart data={topicData} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <NetworkGraph data={networkData} />
            </motion.div>
          </div>

          {/* Insights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white rounded-lg shadow-sm border border-slate-200 p-6"
          >
            <h3 className="text-lg font-semibold text-zinc-800 mb-4">Key Insights</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-zinc-800 mb-2">Topic Distribution</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Politics and Business are the most covered topics</li>
                  <li>• Technology coverage is growing rapidly</li>
                  <li>• Health reporting shows consistent engagement</li>
                  <li>• Environmental coverage is emerging as a key focus</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-zinc-800 mb-2">Network Analysis</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>• Strong clustering around major topic areas</li>
                  <li>• Cross-topic collaboration is common</li>
                  <li>• Specialized beats show clear boundaries</li>
                  <li>• Emerging topics create new network connections</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Analytics;