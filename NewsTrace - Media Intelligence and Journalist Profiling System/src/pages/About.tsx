import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { BarChart3, Globe, Users, TrendingUp, Zap, Shield } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Globe,
      title: 'Autonomous Detection',
      description: 'Automatically discovers official websites from news outlet names using advanced search APIs and web crawling techniques.'
    },
    {
      icon: Users,
      title: 'Comprehensive Extraction',
      description: 'Extracts detailed journalist profiles including names, roles, beats, contact information, and recent articles with high accuracy.'
    },
    {
      icon: TrendingUp,
      title: 'NLP Analysis',
      description: 'Applies natural language processing to analyze article titles and content, extracting topics and categorizing journalist expertise.'
    },
    {
      icon: BarChart3,
      title: 'Interactive Visualizations',
      description: 'Creates dynamic network graphs and analytics dashboards to visualize journalist-topic relationships and outlet structures.'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Processes data in real-time with efficient algorithms and caching mechanisms for instant insights and analysis.'
    },
    {
      icon: Shield,
      title: 'Data Privacy',
      description: 'Ensures ethical data collection practices with respect for privacy policies and publicly available information only.'
    }
  ];

  const stats = [
    { label: 'News Outlets Analyzed', value: '500+' },
    { label: 'Journalists Profiled', value: '15,000+' },
    { label: 'Topics Identified', value: '1,200+' },
    { label: 'Data Accuracy', value: '95%+' }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 to-blue-50">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl sm:text-5xl font-bold text-zinc-800 mb-6">
                About NewsTrace
              </h1>
              <p className="text-xl text-slate-600 mb-8">
                NewsTrace is a cutting-edge platform that revolutionizes how we understand and analyze 
                news outlet structures, journalist networks, and content relationships through autonomous 
                data intelligence and visualization.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-zinc-800 mb-4">Our Mission</h2>
              <p className="text-lg text-slate-600">
                To democratize access to media intelligence by providing comprehensive, automated analysis 
                of news outlet structures and journalist networks, enabling better understanding of information 
                ecosystems and media landscapes.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-lg p-6"
              >
                <h3 className="text-xl font-semibold text-zinc-800 mb-3">What We Do</h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Autonomous website detection and analysis</li>
                  <li>• Comprehensive journalist profile extraction</li>
                  <li>• Advanced topic modeling and categorization</li>
                  <li>• Interactive network visualization</li>
                  <li>• Real-time data processing and insights</li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="bg-slate-50 rounded-lg p-6"
              >
                <h3 className="text-xl font-semibold text-zinc-800 mb-3">Why It Matters</h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Transparency in media structures</li>
                  <li>• Understanding information flow patterns</li>
                  <li>• Research and academic applications</li>
                  <li>• Media literacy and education</li>
                  <li>• Journalistic network analysis</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-zinc-800 mb-4">Core Capabilities</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Advanced technology stack powering comprehensive media intelligence and analysis.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-lg shadow-sm border border-slate-200 p-6"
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
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl font-bold text-zinc-800 mb-4">Platform Impact</h2>
              <p className="text-lg text-slate-600">
                Comprehensive data intelligence across the media landscape.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-indigo-600 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold mb-6">Built with Modern Technology</h2>
              <p className="text-lg opacity-90 mb-8">
                NewsTrace leverages cutting-edge web technologies, machine learning algorithms, 
                and data visualization frameworks to deliver accurate, real-time media intelligence.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
                <div>React & TypeScript</div>
                <div>Natural Language Processing</div>
                <div>Graph Algorithms</div>
                <div>Real-time Analytics</div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;