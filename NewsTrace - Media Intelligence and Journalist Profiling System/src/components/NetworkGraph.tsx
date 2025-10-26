import React, { useEffect, useRef } from 'react';

interface NetworkGraphProps {
  data: {
    journalists: Array<{
      id: string;
      name: string;
      topics: string[];
    }>;
    topics: string[];
  };
}

const NetworkGraph: React.FC<NetworkGraphProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !data.journalists.length) return;

    const svg = svgRef.current;
    const width = svg.clientWidth;
    const height = svg.clientHeight;

    // Clear previous content
    svg.innerHTML = '';

    // Create nodes and links for visualization
    const journalistNodes = data.journalists.map((j, i) => ({
      id: j.id,
      name: j.name,
      type: 'journalist',
      x: Math.random() * width,
      y: Math.random() * height,
    }));

    const topicNodes = data.topics.map((topic, i) => ({
      id: `topic-${topic}`,
      name: topic,
      type: 'topic',
      x: Math.random() * width,
      y: Math.random() * height,
    }));

    const links: Array<{ source: string; target: string }> = [];
    data.journalists.forEach(journalist => {
      journalist.topics.forEach(topic => {
        links.push({
          source: journalist.id,
          target: `topic-${topic}`
        });
      });
    });

    // Simple force-directed layout simulation
    const allNodes = [...journalistNodes, ...topicNodes];
    
    // Draw links
    links.forEach(link => {
      const sourceNode = allNodes.find(n => n.id === link.source);
      const targetNode = allNodes.find(n => n.id === link.target);
      
      if (sourceNode && targetNode) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', sourceNode.x.toString());
        line.setAttribute('y1', sourceNode.y.toString());
        line.setAttribute('x2', targetNode.x.toString());
        line.setAttribute('y2', targetNode.y.toString());
        line.setAttribute('stroke', '#e2e8f0');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
      }
    });

    // Draw nodes
    allNodes.forEach(node => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', node.x.toString());
      circle.setAttribute('cy', node.y.toString());
      circle.setAttribute('r', node.type === 'journalist' ? '8' : '6');
      circle.setAttribute('fill', node.type === 'journalist' ? '#4f46e5' : '#06b6d4');
      circle.setAttribute('stroke', '#fff');
      circle.setAttribute('stroke-width', '2');
      circle.style.cursor = 'pointer';
      
      // Add hover effect
      circle.addEventListener('mouseenter', () => {
        circle.setAttribute('r', node.type === 'journalist' ? '10' : '8');
      });
      
      circle.addEventListener('mouseleave', () => {
        circle.setAttribute('r', node.type === 'journalist' ? '8' : '6');
      });

      svg.appendChild(circle);

      // Add labels
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', (node.x + 12).toString());
      text.setAttribute('y', (node.y + 4).toString());
      text.setAttribute('font-size', '12');
      text.setAttribute('fill', '#374151');
      text.textContent = node.name.length > 15 ? node.name.substring(0, 15) + '...' : node.name;
      svg.appendChild(text);
    });

  }, [data]);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-zinc-800 mb-4">Journalist-Topic Network</h3>
      <div className="w-full h-96 border border-slate-200 rounded-lg overflow-hidden">
        <svg
          ref={svgRef}
          width="100%"
          height="100%"
          className="w-full h-full"
        >
          {/* Graph will be rendered here */}
        </svg>
      </div>
      <div className="flex items-center justify-center mt-4 space-x-6 text-sm text-slate-600">
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-indigo-600 mr-2"></div>
          <span>Journalists</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-cyan-500 mr-2"></div>
          <span>Topics</span>
        </div>
      </div>
    </div>
  );
};

export default NetworkGraph;