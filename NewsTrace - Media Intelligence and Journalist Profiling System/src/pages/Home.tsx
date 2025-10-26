import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Search, Users, TrendingUp, Globe, Zap } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';

const Home: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success(`Analysis started for ${query}`);
      navigate('/dashboard', { state: { outlet: query } });
    } catch (error) {
      toast.error('Failed to analyze outlet. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: Globe,
      title: 'Auto Website Detection',
      description: 'Automatically discovers official websites from news outlet names using advanced search APIs.'
    },
    {
      icon: Users,
      title: 'Journalist Extraction',
      description: 'Scrapes and extracts comprehensive journalist profiles with contact information and beats.'
    },
    {
      icon: TrendingUp,
      title: 'Topic Analysis',
      description: 'Uses NLP to analyze article titles and categorize journalists by topic expertise.'
    },
    {
      icon: BarChart3,
      title: 'Interactive Visualizations',
      description: 'Generates network graphs and analytics dashboards for journalist-topic relationships.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="flex justify-center mb-8">
                <div className="flex items-center space-x-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium">
                  <Zap className="h-4 w-4" />
                  <span>Autonomous Journalist Intelligence</span>
                </div>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-zinc-800 mb-6">
                Discover & Visualize
                <span className="block text-indigo-600">News Outlet Intelligence</span>
              </h1>
              
              <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto">
                NewsTrace autonomously detects, extracts, and visualizes journalist data from any news outlet. 
                Get comprehensive insights into reporter networks, topic expertise, and content relationships.
              </p>
              
              <div className="mb-16">
                <SearchBar 
                  onSearch={handleSearch}
                  isLoading={isLoading}
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-4">
                Powerful Intelligence Features
              </h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Advanced automation and analytics to understand news outlet structures and journalist networks.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-lg mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-800 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <h2 className="text-3xl sm:text-4xl font-bold mb-12">
                Comprehensive Data Extraction
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold mb-2">30+</div>
                  <div className="text-lg opacity-90">Journalists per Outlet</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold mb-2">50+</div>
                  <div className="text-lg opacity-90">Topics Analyzed</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold mb-2">100%</div>
                  <div className="text-lg opacity-90">Automated Process</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-zinc-800 mb-6">
                Ready to Analyze Your First Outlet?
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                Start discovering journalist networks and topic relationships in seconds.
              </p>
              <SearchBar 
                onSearch={handleSearch}
                isLoading={isLoading}
                placeholder="Try CNN, BBC, Reuters, or any news outlet..."
              />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;