import React, { useState } from 'react';
import { Container } from '../layout/Container';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInView } from '../animations/FadeInView';
import { Clock, Zap, TrendingUp, Calendar, Eye, BookOpen, Smartphone, Monitor, Columns, AlignJustify, RotateCcw } from 'lucide-react';
import { Button } from '../ui/Button';

interface LearningMode {
  name: string;
  icon: React.ReactNode;
  schedule: string;
  wordCount: string;
  sentences: string;
  description: string;
  useCase: string;
  color: string;
  exampleContent: string;
  wordCountNum: number;
  sentenceCountNum: number;
  chunksPerSession: string;
  sessionDuration: string;
  breakDuration: string;
}

type DisplayMode = 'compact' | 'normal' | 'wide' | 'stretched';
type FontSize = 'small' | 'medium' | 'large';

export const LearningModes: React.FC = () => {
  const [expandedMode, setExpandedMode] = useState<string | null>(null);
  const [displayMode, setDisplayMode] = useState<DisplayMode>('normal');
  const [fontSize, setFontSize] = useState<FontSize>('medium');
  
  const modes: LearningMode[] = [
    {
      name: 'Ultra-Cram',
      icon: <Zap className="w-8 h-8" />,
      schedule: '30s → 2h → 1d → 3d...',
      wordCount: '50-75 words',
      sentences: '4-6 sentences',
      description: 'For urgent learning needs with multiple reviews per day initially',
      useCase: 'Best for exams or deadlines',
      color: 'text-red',
      exampleContent: 'Photosynthesis is the process plants use to convert sunlight into energy. Plants absorb light through chlorophyll in their leaves. They combine carbon dioxide from the air with water from the soil. This chemical reaction produces glucose for energy and releases oxygen. The oxygen we breathe comes from this process.',
      wordCountNum: 52,
      sentenceCountNum: 5,
      chunksPerSession: '3-4 chunks',
      sessionDuration: '15-20 minutes',
      breakDuration: '5-10 minutes'
    },
    {
      name: 'Cram',
      icon: <Clock className="w-8 h-8" />,
      schedule: '2h → 1d → 3d → 7d...',
      wordCount: '50-75 words',
      sentences: '4-6 sentences',
      description: 'Accelerated learning pace with daily reviews at the start',
      useCase: 'Good for important topics',
      color: 'text-red',
      exampleContent: 'The French Revolution began in 1789 with the storming of the Bastille. Economic crisis and social inequality fueled widespread discontent among the common people. King Louis XVI called the Estates-General for the first time in 175 years. The Third Estate declared itself the National Assembly and took the Tennis Court Oath. This revolutionary period transformed France from an absolute monarchy to a republic.',
      wordCountNum: 63,
      sentenceCountNum: 5,
      chunksPerSession: '3-5 chunks',
      sessionDuration: '20-25 minutes',
      breakDuration: '5-10 minutes'
    },
    {
      name: 'Steady',
      icon: <TrendingUp className="w-8 h-8" />,
      schedule: '1d → 3d → 7d → 14d...',
      wordCount: '75-125 words',
      sentences: '5-8 sentences',
      description: 'Balanced approach that is sustainable long-term',
      useCase: 'Recommended for most topics',
      color: 'text-green',
      exampleContent: 'The water cycle describes how water moves through Earth\'s atmosphere, land, and oceans. Water evaporates from oceans, lakes, and rivers when heated by the sun. As water vapor rises, it cools and condenses into tiny droplets that form clouds. When these droplets become heavy enough, they fall as precipitation. Some water infiltrates the soil to become groundwater, while surface water flows into streams and rivers. Plants absorb water through their roots and release it through transpiration. This continuous cycle redistributes water across the planet, supporting all life on Earth.',
      wordCountNum: 93,
      sentenceCountNum: 7,
      chunksPerSession: '4-6 chunks',
      sessionDuration: '25-30 minutes',
      breakDuration: '10-15 minutes'
    },
    {
      name: 'Extended',
      icon: <Calendar className="w-8 h-8" />,
      schedule: '3d → 7d → 14d → 30d...',
      wordCount: '100-150 words',
      sentences: '7-10 sentences',
      description: 'Relaxed pace with less frequent reviews',
      useCase: 'For supplementary learning',
      color: 'text-navy',
      exampleContent: 'Ecosystems are complex networks of living organisms interacting with their physical environment. They include producers like plants that convert sunlight into energy through photosynthesis. Herbivores consume these plants, while carnivores feed on other animals. Decomposers such as bacteria and fungi break down dead organic matter, recycling nutrients back into the soil. Energy flows through the ecosystem in one direction, from the sun through various trophic levels. However, nutrients cycle continuously through the system. Each species plays a specific role, contributing to the ecosystem\'s overall balance. Human activities can disrupt these delicate relationships, leading to habitat loss and species extinction. Understanding ecosystems helps us protect biodiversity and maintain environmental health.',
      wordCountNum: 112,
      sentenceCountNum: 9,
      chunksPerSession: '5-7 chunks',
      sessionDuration: '30-35 minutes',
      breakDuration: '10-15 minutes'
    }
  ];

  const getDisplayModeClasses = () => {
    switch (displayMode) {
      case 'compact':
        return 'max-w-xs mx-auto';
      case 'normal':
        return 'max-w-md mx-auto';
      case 'wide':
        return 'max-w-4xl mx-auto';
      case 'stretched':
        return 'w-full text-justify';
      default:
        return 'max-w-md mx-auto';
    }
  };

  const getFontSizeClasses = () => {
    switch (fontSize) {
      case 'small':
        return 'text-sm';
      case 'medium':
        return 'text-base';
      case 'large':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  return (
    <section className="py-20 bg-white">
      <Container>
        <FadeInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bree font-bold text-navy mb-4">
            The Science of Learning Modes
          </h2>
          <p className="text-xl text-navy text-opacity-70 max-w-3xl mx-auto">
            Understanding the cognitive research behind our spaced repetition system
          </p>
        </FadeInView>

        {/* Interactive Example Demonstrations */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {modes.map((mode, index) => (
            <motion.div
              key={index}
              className="bg-cream rounded-xl p-6 hover:shadow-xl transition-shadow duration-300"
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    ease: [0.17, 0.55, 0.55, 1]
                  }
                }
              }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`${mode.color}`}>
                    {mode.icon}
                  </div>
                  <h3 className="text-xl font-bree font-bold text-navy">
                    {mode.name} Example
                  </h3>
                </div>
                <div className="text-sm bg-white rounded px-3 py-1">
                  <span className="font-bold text-navy">{mode.wordCount}</span>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                className="w-full flex items-center justify-center gap-2 hover:text-cream"
                onClick={() => setExpandedMode(expandedMode === mode.name ? null : mode.name)}
              >
                <Eye className="w-4 h-4" />
                {expandedMode === mode.name ? 'Hide Interactive Demo' : 'Try Interactive Demo'}
              </Button>
              
              <AnimatePresence>
                {expandedMode === mode.name && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-navy border-opacity-10">
                      <div className="bg-white rounded-lg p-4">
                        <div className="flex flex-col gap-4">
                          {/* Header */}
                          <div className="flex items-center justify-between">
                            <h4 className="font-bree text-lg text-navy flex items-center gap-2">
                              <BookOpen className="w-5 h-5" />
                              Example Content
                            </h4>
                            <div className="flex gap-3 text-sm">
                              <span className="bg-cream px-2 py-1 rounded text-navy">
                                {mode.wordCountNum} words
                              </span>
                              <span className="bg-cream px-2 py-1 rounded text-navy">
                                {mode.sentenceCountNum} sentences
                              </span>
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="bg-cream rounded-lg p-3 space-y-3">
                            {/* Font Size Controls */}
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-navy text-opacity-60 font-bold">TEXT SIZE:</span>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => setFontSize('small')}
                                  className={`px-3 py-1 rounded text-sm font-bree transition-all ${
                                    fontSize === 'small' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                >
                                  A-
                                </button>
                                <button
                                  onClick={() => setFontSize('medium')}
                                  className={`px-3 py-1 rounded text-sm font-bree transition-all ${
                                    fontSize === 'medium' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                >
                                  A
                                </button>
                                <button
                                  onClick={() => setFontSize('large')}
                                  className={`px-3 py-1 rounded text-sm font-bree transition-all ${
                                    fontSize === 'large' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                >
                                  A+
                                </button>
                              </div>
                            </div>

                            {/* Layout Controls */}
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-navy text-opacity-60 font-bold">LAYOUT:</span>
                              <div className="flex gap-1 flex-wrap">
                                <button
                                  onClick={() => setDisplayMode('compact')}
                                  className={`px-2 py-1 rounded text-sm transition-all flex items-center gap-1 ${
                                    displayMode === 'compact' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                  title="Narrow column - Mobile view"
                                >
                                  <Smartphone className="w-3 h-3" />
                                  Compact
                                </button>
                                <button
                                  onClick={() => setDisplayMode('normal')}
                                  className={`px-2 py-1 rounded text-sm transition-all flex items-center gap-1 ${
                                    displayMode === 'normal' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                  title="Standard column width"
                                >
                                  <Columns className="w-3 h-3" />
                                  Normal
                                </button>
                                <button
                                  onClick={() => setDisplayMode('wide')}
                                  className={`px-2 py-1 rounded text-sm transition-all flex items-center gap-1 ${
                                    displayMode === 'wide' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                  title="Wide page layout - fewer lines"
                                >
                                  <Monitor className="w-3 h-3" />
                                  Wide Page
                                </button>
                                <button
                                  onClick={() => setDisplayMode('stretched')}
                                  className={`px-2 py-1 rounded text-sm transition-all flex items-center gap-1 ${
                                    displayMode === 'stretched' 
                                      ? 'bg-navy text-cream' 
                                      : 'bg-white text-navy hover:bg-navy hover:text-cream'
                                  }`}
                                  title="Full page width with justified text"
                                >
                                  <AlignJustify className="w-3 h-3" />
                                  Full Page
                                </button>
                                <button
                                  onClick={() => {
                                    setDisplayMode('normal');
                                    setFontSize('medium');
                                  }}
                                  className="px-2 py-1 rounded text-sm bg-white text-navy hover:bg-red hover:text-cream transition-all flex items-center gap-1 ml-2"
                                  title="Reset to default"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                  Reset
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Content with dynamic styling */}
                          <div className="border border-navy border-opacity-20 rounded-lg p-4 bg-gray-50">
                            <div className={`transition-all duration-300 ${getDisplayModeClasses()}`}>
                              <p className={`text-navy text-opacity-80 leading-relaxed ${getFontSizeClasses()}`}>
                                {mode.exampleContent.split('. ').map((sentence, idx) => (
                                  <span key={idx}>
                                    <span className="hover:bg-yellow-100 transition-colors duration-200">
                                      {sentence}
                                      {idx < mode.sentenceCountNum - 1 ? '. ' : '.'}
                                    </span>
                                  </span>
                                ))}
                              </p>
                            </div>
                          </div>

                          <div className="mt-3 pt-3 border-t border-navy border-opacity-10">
                            <p className="text-xs text-navy text-opacity-60 italic">
                              Reading time: ~{Math.ceil(mode.wordCountNum / 200 * 60)} seconds
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <div className="space-y-8">
          <FadeInView>
            <div className="bg-gradient-to-r from-navy to-green p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bree font-bold mb-6 text-center">
                The Science Behind Our Content Recommendations
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">Cognitive Processing Limits</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Research shows we can only actively process 3-5 meaningful units at once.
                    Each sentence contains 1-2 key ideas, so 4-8 sentences hits the sweet spot
                    of our working memory's processing capacity.
                  </p>
                </div>

                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">The 20-Second Rule</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Most people can read and process 4-8 sentences in about 20-30 seconds,
                    which aligns with working memory's time limits before information starts
                    degrading without rehearsal.
                  </p>
                </div>

                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">Rapid Review Optimization</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Ultra-Cram and Cram modes use shorter chunks (4-6 sentences) to prevent
                    cognitive overload during frequent reviews. When seeing material multiple
                    times per day, each exposure must be digestible.
                  </p>
                </div>

                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">Long-Term Retention</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Steady mode's 5-8 sentence range matches research on optimal chunk sizes
                    for long-term retention. Extended mode allows 7-10 sentences with more
                    context, as longer gaps between reviews allow deeper processing.
                  </p>
                </div>
              </div>
            </div>
          </FadeInView>

          <FadeInView>
            <div className="bg-gradient-to-r from-red to-navy p-8 rounded-2xl text-white">
              <h3 className="text-2xl font-bree font-bold mb-6 text-center">
                Why Study Session Limits Matter
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">The 30-Minute Wall</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Research consistently shows cognitive performance degrades sharply after
                    25-30 minutes of focused learning. Your encoding efficiency drops by about
                    40% after this point.
                  </p>
                </div>

                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">Working Memory Saturation</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Your brain can actively process 4±1 chunks simultaneously. Once you hit
                    5-6 chunks, earlier material starts getting pushed out before it's properly
                    encoded to long-term memory.
                  </p>
                </div>

                <div>
                  <h4 className="font-bree text-lg mb-3 text-cream">The Spacing Paradox</h4>
                  <p className="text-cream text-opacity-90 text-sm">
                    Three focused 20-minute sessions outperform one exhausting 60-minute
                    marathon by about 74% for long-term retention. Less is literally more
                    when spaced properly.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-cream border-opacity-30">
                <h4 className="font-bree text-lg mb-4 text-center text-cream">Mode-Specific Session Design</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="bg-black bg-opacity-20 rounded-lg p-3">
                    <span className="font-bold text-white">Ultra-Cram/Cram:</span>
                    <p className="text-white text-opacity-90 mt-1">
                      Shorter sessions (3-4 chunks) since you'll have multiple reviews per day.
                      Prevents burnout while maintaining high frequency.
                    </p>
                  </div>
                  <div className="bg-black bg-opacity-20 rounded-lg p-3">
                    <span className="font-bold text-white">Steady:</span>
                    <p className="text-white text-opacity-90 mt-1">
                      The optimal 4-6 chunks matches the research sweet spot for sustained
                      daily practice without cognitive fatigue.
                    </p>
                  </div>
                  <div className="bg-black bg-opacity-20 rounded-lg p-3">
                    <span className="font-bold text-white">Extended:</span>
                    <p className="text-white text-opacity-90 mt-1">
                      Can push to 5-7 chunks since you have days to consolidate between
                      sessions, allowing for deeper processing.
                    </p>
                  </div>
                  <div className="bg-black bg-opacity-20 rounded-lg p-3">
                    <span className="font-bold text-white">Break Requirements:</span>
                    <p className="text-white text-opacity-90 mt-1">
                      5-10 min breaks for sessions under 25 min, 10-15 min for 30+ min sessions.
                      This resets working memory and prevents interference.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeInView>
        </div>
      </Container>
    </section>
  );
};