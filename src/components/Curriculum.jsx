import React from 'react';
import '../styles/Curriculum.css';

const Curriculum = () => {
  const learningItems = [
    'LangGraph – Agentic Workflows & State Machines',
    'CrewAI – Team of Collaborative Agents',
    'AutoGen – Multi-Agent Conversations',
    'LlamaIndex + RAG (Retrieval-Augmented Generation)',
    'LangChain – Tools, Chains & Templates',
    'MCP (Model Context Protocol)',
    'A2A (Agent-to-Agent) Communication Strategies'
  ];

  return (
    <section className="curriculum">
      <div className="container">
        <h2 className="section-title">What You Will Learn</h2>
        <div className="curriculum-grid">
          {learningItems.map((item, index) => (
            <div key={index} className="curriculum-card">
              <div className="card-icon">✓</div>
              <p className="card-text">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Curriculum;


