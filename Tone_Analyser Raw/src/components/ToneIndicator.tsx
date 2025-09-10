import React from 'react';
import { motion } from 'framer-motion';
import { ToneAnalysis } from '../types';

interface ToneIndicatorProps {
  analysis: ToneAnalysis;
}

const ToneIndicator: React.FC<ToneIndicatorProps> = ({ analysis }) => {
  const getToneColor = (_tone: string, sentiment: string) => {
    if (sentiment === 'positive') return '#10B981';
    if (sentiment === 'negative') return '#EF4444';
    return '#F59E0B';
  };

  const getPolitenessFill = (politeness: number) => {
    if (politeness > 0.7) return '#10B981';
    if (politeness > 0.4) return '#F59E0B';
    return '#EF4444';
  };

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (analysis.confidence * circumference);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <div className="text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Tone Analysis</h3>
        <div className="relative w-32 h-32 mx-auto mb-4">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-gray-200"
            />
            <motion.circle
              cx="50"
              cy="50"
              r={radius}
              stroke={getToneColor(analysis.tone, analysis.sentiment)}
              strokeWidth="6"
              fill="transparent"
              strokeLinecap="round"
              style={{ strokeDasharray, strokeDashoffset }}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">
                {Math.round(analysis.confidence * 100)}%
              </div>
              <div className="text-sm text-gray-600">Confidence</div>
            </div>
          </div>
        </div>
        <div className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium"
             style={{ 
               backgroundColor: getToneColor(analysis.tone, analysis.sentiment) + '20',
               color: getToneColor(analysis.tone, analysis.sentiment)
             }}>
          <div className="w-2 h-2 rounded-full mr-2"
               style={{ backgroundColor: getToneColor(analysis.tone, analysis.sentiment) }}></div>
          {analysis.tone.toUpperCase()}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Politeness Level</span>
            <span className="text-sm text-gray-600">{Math.round(analysis.politeness * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-3 rounded-full"
              style={{ backgroundColor: getPolitenessFill(analysis.politeness) }}
              initial={{ width: 0 }}
              animate={{ width: `${analysis.politeness * 100}%` }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Rude</span>
            <span>Extremely Polite</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Formality</div>
            <div className="text-2xl font-bold" style={{ color: getToneColor(analysis.tone, analysis.sentiment) }}>
              {Math.round(analysis.formality * 100)}%
            </div>
          </div>
          <div>
            <div className="text-sm font-medium text-gray-700 mb-2">Urgency</div>
            <div className="text-2xl font-bold" style={{ color: analysis.urgency > 0.5 ? '#EF4444' : '#10B981' }}>
              {Math.round(analysis.urgency * 100)}%
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Emotional Components</h4>
          <div className="space-y-2">
            {Object.entries(analysis.emotions).map(([emotion, value]) => (
              <div key={emotion} className="flex items-center justify-between">
                <span className="text-xs capitalize text-gray-600">{emotion}</span>
                <div className="flex items-center">
                  <div className="w-16 bg-gray-200 rounded-full h-1.5 mr-2">
                    <motion.div
                      className="h-1.5 rounded-full bg-blue-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${value * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-8">{Math.round(value * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToneIndicator;