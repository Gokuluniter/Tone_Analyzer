import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Copy, Check, Wand2 } from 'lucide-react';

const EmailRewriter: React.FC = () => {
  const [originalEmail, setOriginalEmail] = useState('');
  const [targetTone, setTargetTone] = useState('professional');
  const [formality, setFormality] = useState<'casual' | 'professional' | 'formal'>('professional');
  const [length, setLength] = useState<'shorter' | 'same' | 'longer'>('same');
  const [rewrittenEmail, setRewrittenEmail] = useState('');
  const [isRewriting, setIsRewriting] = useState(false);
  const [copied, setCopied] = useState(false);

  const toneOptions = [
    { value: 'professional', label: 'Professional', color: '#3B82F6' },
    { value: 'friendly', label: 'Friendly', color: '#10B981' },
    { value: 'formal', label: 'Formal', color: '#8B5CF6' },
    { value: 'casual', label: 'Casual', color: '#F59E0B' },
    { value: 'persuasive', label: 'Persuasive', color: '#EF4444' },
    { value: 'apologetic', label: 'Apologetic', color: '#6B7280' },
  ];

  const rewriteEmail = async () => {
    if (!originalEmail.trim()) return;

    setIsRewriting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock AI rewriting based on selected parameters
    let rewritten = originalEmail;
    
    switch (targetTone) {
      case 'professional':
        rewritten = `Dear Recipient,\n\nI hope this message finds you well. ${originalEmail.replace(/hi|hello|hey/gi, 'I am writing to')} I would appreciate your attention to this matter.\n\nBest regards,\n[Your Name]`;
        break;
      case 'friendly':
        rewritten = `Hi there!\n\n${originalEmail.replace(/Dear|Sincerely/gi, '')} Hope you're having a great day! 😊\n\nCheers,\n[Your Name]`;
        break;
      case 'formal':
        rewritten = `Dear Sir/Madam,\n\nI am writing to formally address the following matter: ${originalEmail}.\n\nI respectfully request your prompt attention to this correspondence.\n\nYours sincerely,\n[Your Name]`;
        break;
      case 'casual':
        rewritten = `Hey!\n\n${originalEmail.replace(/Dear|Sincerely|Best regards/gi, '')} Let me know what you think!\n\nTalk soon!`;
        break;
      case 'persuasive':
        rewritten = `Hello,\n\nI wanted to reach out because ${originalEmail}. This is a fantastic opportunity that I believe would benefit both of us. I'd love to discuss this further at your convenience.\n\nLooking forward to your response!`;
        break;
      case 'apologetic':
        rewritten = `Dear Recipient,\n\nI sincerely apologize for any inconvenience, but I wanted to address the following: ${originalEmail}. I understand this may not be ideal, and I appreciate your understanding.\n\nThank you for your patience.`;
        break;
    }

    if (length === 'shorter') {
      rewritten = rewritten.split('\n').slice(0, -2).join('\n');
    } else if (length === 'longer') {
      rewritten += '\n\nPlease feel free to reach out if you have any questions or need additional clarification. I am available at your convenience to discuss this matter further.';
    }

    setRewrittenEmail(rewritten);
    setIsRewriting(false);
  };

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(rewrittenEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Email Tone Rewriter</h2>
        <p className="text-gray-600">Transform your emails to match any desired tone or style</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Original Email</h3>
            <textarea
              value={originalEmail}
              onChange={(e) => setOriginalEmail(e.target.value)}
              placeholder="Paste your original email here..."
              rows={8}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Rewriting Options</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">Target Tone</label>
                <div className="grid grid-cols-2 gap-3">
                  {toneOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setTargetTone(option.value)}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        targetTone === option.value
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <div 
                          className="w-3 h-3 rounded-full mr-2"
                          style={{ backgroundColor: option.color }}
                        ></div>
                        {option.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Formality</label>
                  <select
                    value={formality}
                    onChange={(e) => setFormality(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="casual">Casual</option>
                    <option value="professional">Professional</option>
                    <option value="formal">Formal</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Length</label>
                  <select
                    value={length}
                    onChange={(e) => setLength(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="shorter">Shorter</option>
                    <option value="same">Same Length</option>
                    <option value="longer">Longer</option>
                  </select>
                </div>
              </div>

              <motion.button
                onClick={rewriteEmail}
                disabled={!originalEmail.trim() || isRewriting}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-lg font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isRewriting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Rewriting...</span>
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4" />
                    <span>Rewrite Email</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>

        <div>
          {rewrittenEmail ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl shadow-lg p-6"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800">Rewritten Email</h3>
                <motion.button
                  onClick={copyToClipboard}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </motion.button>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <pre className="whitespace-pre-wrap text-sm text-gray-800 font-mono">
                  {rewrittenEmail}
                </pre>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Tone: <span className="font-medium capitalize">{targetTone}</span></span>
                <span>Characters: {rewrittenEmail.length}</span>
              </div>
            </motion.div>
          ) : (
            <div className="bg-gray-100 rounded-2xl shadow-lg p-6 h-full flex items-center justify-center">
              <div className="text-center text-gray-500">
                <RefreshCw className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Your rewritten email will appear here</p>
                <p className="text-sm mt-2">Choose your preferred tone and click rewrite</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailRewriter;