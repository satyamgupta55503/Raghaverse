import React, { useState } from 'react';
import { Code, Database, Brain, Cloud, Smartphone, Globe, Terminal, Zap } from 'lucide-react';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('frontend');
  const [showCode, setShowCode] = useState(false);

  const skillCategories = {
    frontend: {
      title: 'Frontend Technologies',
      icon: <Smartphone className="w-6 h-6" />,
      color: 'from-blue-400 to-cyan-400',
      skills: [
        { name: 'React', level: 90, description: 'Component-based UI development' },
        { name: 'HTML/CSS', level: 95, description: 'Modern web markup and styling' },
        { name: 'JavaScript', level: 85, description: 'Interactive web experiences' },
        { name: 'AI Tech Integration', level: 80, description: 'AI-powered frontend features' },
      ]
    },
    backend: {
      title: 'Backend Development',
      icon: <Database className="w-6 h-6" />,
      color: 'from-green-400 to-blue-400',
      skills: [
        { name: 'Django', level: 88, description: 'Python web framework mastery' },
        { name: 'Python', level: 92, description: 'Backend logic and algorithms' },
        { name: 'API Development', level: 85, description: 'RESTful services creation' },
        { name: 'Database Design', level: 80, description: 'Efficient data modeling' },
      ]
    },
    ai: {
      title: 'AI/ML & Cloud',
      icon: <Brain className="w-6 h-6" />,
      color: 'from-purple-400 to-pink-400',
      skills: [
        { name: 'Machine Learning', level: 85, description: 'Predictive model development' },
        { name: 'Cloud Computing', level: 82, description: 'Scalable infrastructure' },
        { name: 'Data Analysis', level: 88, description: 'Insights from complex data' },
        { name: 'AI Ethics', level: 90, description: 'Responsible AI development' },
      ]
    }
  };

  const codeSnippets = {
    python: `# AI-powered sentiment analysis
import tensorflow as tf
from transformers import pipeline

class SentimentAnalyzer:
    def __init__(self):
        self.classifier = pipeline(
            "sentiment-analysis",
            model="distilbert-base-uncased-finetuned-sst-2-english"
        )
    
    def analyze(self, text):
        result = self.classifier(text)
        return {
            'sentiment': result[0]['label'],
            'confidence': result[0]['score']
        }`,
    react: `// Interactive AI Chat Component
import React, { useState, useEffect } from 'react';

const AIChat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  
  const sendMessage = async () => {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input })
    });
    
    const aiResponse = await response.json();
    setMessages([...messages, 
      { user: input, ai: aiResponse.reply }
    ]);
  };
  
  return (
    <div className="ai-chat-container">
      {/* Chat implementation */}
    </div>
  );
};`,
    django: `# Django AI Integration
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import ChatSession
from .ai_service import get_ai_response

@csrf_exempt
def ai_chat_endpoint(request):
    if request.method == 'POST':
        data = json.loads(request.body)
        user_message = data.get('message')
        
        # Process with AI
        ai_response = get_ai_response(user_message)
        
        # Save to database
        ChatSession.objects.create(
            user_input=user_message,
            ai_output=ai_response
        )
        
        return JsonResponse({
            'reply': ai_response,
            'status': 'success'
        })`
  };

  const projects = [
    {
      title: 'AI Study Assistant',
      tech: ['Python', 'React', 'TensorFlow'],
      color: 'from-blue-400 to-purple-400',
      description: 'Personal AI tutor for academic subjects'
    },
    {
      title: 'Cloud Learning Platform',
      tech: ['Django', 'AWS', 'React'],
      color: 'from-green-400 to-cyan-400',
      description: 'Scalable e-learning management system'
    },
    {
      title: 'Speech Recognition App',
      tech: ['Python', 'ML', 'WebAPI'],
      color: 'from-purple-400 to-pink-400',
      description: 'Voice-controlled presentation tool'
    }
  ];

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Skills & Projects
            </span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Cutting-edge technical expertise across full-stack development, AI/ML, and cloud technologies
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Skills Panel */}
          <div className="lg:col-span-2">
            {/* Tab Navigation */}
            <div className="flex flex-wrap gap-2 mb-8">
              {Object.entries(skillCategories).map(([key, category]) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-full transition-all duration-300 ${
                    activeTab === key
                      ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                      : 'bg-white/5 text-white/70 hover:bg-white/10'
                  }`}
                >
                  {category.icon}
                  <span className="font-medium">{category.title}</span>
                </button>
              ))}
            </div>

            {/* Skills Display */}
            <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10">
              <div className="space-y-6">
                {skillCategories[activeTab].skills.map((skill, index) => (
                  <div key={index} className="group space-hover">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold text-white group-hover:text-cyan-400 transition-colors duration-300">
                        {skill.name}
                      </h4>
                      <span className="text-sm text-white/60">{skill.level}%</span>
                    </div>
                    <p className="text-white/50 text-sm mb-3">{skill.description}</p>
                    <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 bg-gradient-to-r ${skillCategories[activeTab].color} rounded-full transition-all duration-1000 group-hover:shadow-neon group-hover:animate-pulse`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Demo */}
            <div className="mt-8">
              <button
                onClick={() => setShowCode(!showCode)}
                className="flex items-center space-x-2 mb-4 text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
              >
                <Terminal className="w-5 h-5" />
                <span>{showCode ? 'Hide' : 'Show'} Code Examples</span>
              </button>

              {showCode && (
                <div className="bg-gray-900/80 backdrop-blur-md rounded-2xl p-6 border border-cyan-400/30">
                  <div className="flex space-x-2 mb-4">
                    {Object.keys(codeSnippets).map((lang) => (
                      <button
                        key={lang}
                        className="px-3 py-1 bg-cyan-400/20 text-cyan-400 rounded-full text-sm hover:bg-cyan-400/30 transition-all duration-300"
                      >
                        {lang.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <pre className="text-green-400 text-sm overflow-x-auto">
                    <code>{codeSnippets.python}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Projects Sidebar */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h3>
            
            {projects.map((project, index) => (
              <div key={index} className="group relative space-hover">
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-all duration-300`}></div>
                <div className="relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-white/30 transition-all duration-300 transform hover:scale-105 holographic">
                  <h4 className="font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {project.title}
                  </h4>
                  <p className="text-white/60 text-sm mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Project Status */}
                  <div className="mt-4 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-green-400 text-xs">Active Development</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;