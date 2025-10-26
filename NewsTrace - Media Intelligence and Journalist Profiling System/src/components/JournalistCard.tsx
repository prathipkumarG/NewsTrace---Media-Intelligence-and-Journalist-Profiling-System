import React from 'react';
import { ExternalLink, Mail, Twitter, Calendar } from 'lucide-react';

interface JournalistCardProps {
  journalist: {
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
  };
}

const JournalistCard: React.FC<JournalistCardProps> = ({ journalist }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-zinc-800">{journalist.name}</h3>
          <p className="text-sm text-slate-600">{journalist.role}</p>
          <p className="text-sm text-indigo-600 font-medium">{journalist.beat}</p>
        </div>
        <div className="flex space-x-2">
          {journalist.email && (
            <a
              href={`mailto:${journalist.email}`}
              className="text-slate-400 hover:text-blue-500 transition-colors"
              aria-label={`Email ${journalist.name}`}
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
          {journalist.twitter && (
            <a
              href={journalist.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-500 transition-colors"
              aria-label={`${journalist.name} on Twitter`}
            >
              <Twitter className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="mb-4">
        <h4 className="text-sm font-medium text-zinc-800 mb-2">Latest Article</h4>
        <p className="text-sm text-slate-600 line-clamp-2">{journalist.latestArticle}</p>
        <div className="flex items-center mt-2 text-xs text-slate-500">
          <Calendar className="h-3 w-3 mr-1" />
          <span>{journalist.publicationDate}</span>
          <span className="mx-2">•</span>
          <span>{journalist.section}</span>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium text-zinc-800 mb-2">Topics</h4>
        <div className="flex flex-wrap gap-1">
          {journalist.topics.slice(0, 4).map((topic, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700"
            >
              {topic}
            </span>
          ))}
          {journalist.topics.length > 4 && (
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
              +{journalist.topics.length - 4} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default JournalistCard;