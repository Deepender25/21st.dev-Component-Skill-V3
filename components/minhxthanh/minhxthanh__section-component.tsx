import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MessageSquare, TrendingUp, Eye, Copy } from 'lucide-react';

// Scroll-triggered fade in animation
const FadeInOnScroll = ({ children, className = '', delay = 0, direction = 'up' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 50 : direction === 'down' ? -50 : 0,
      x: direction === 'left' ? 50 : direction === 'right' ? -50 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.25, 0.25, 0.25, 0.75],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Staggered children animation
const StaggeredContainer = ({ children, className = '', staggerDelay = 0.1 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={containerVariants}
      className={className}
    >
      {React.Children.map(children, (child, index) => (
        <motion.div key={index} variants={itemVariants}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
};

const IntelligenceSection = () => {
  const [activeDemo, setActiveDemo] = useState(0);

  const demos = [
    {
      id: 0,
      title: "Natural Language Processing",
      description: "Advanced text analysis with sentiment, entities, and intent recognition",
      icon: MessageSquare,
      color: "blue",
      code: {
        javascript: `const response = await neuralflow.nlp.analyze({
  text: "I love this new AI platform!",
  features: ["sentiment", "entities", "intent"]
});

console.log(response);
// Output: {
//   sentiment: { score: 0.94, label: "positive" },
//   entities: [{ text: "AI platform", type: "product" }],
//   intent: { category: "feedback", confidence: 0.89 }
// }`,
        python: `response = neuralflow.nlp.analyze(
    text="I love this new AI platform!",
    features=["sentiment", "entities", "intent"]
)

print(response)
# Output: {
#   "sentiment": {"score": 0.94, "label": "positive"},
#   "entities": [{"text": "AI platform", "type": "product"}],
#   "intent": {"category": "feedback", "confidence": 0.89}
# }`,
        curl: `curl -X POST "https://api.neuralflow.dev/v1/nlp/analyze" \\
  -H "Authorization: Bearer YOUR_API_KEY"\ -H"Content-Type: application/json" \\
  -d '{
    "text": "I love this new AI platform!",
    "features": ["sentiment", "entities", "intent"]
  }'`
      },
      result: {
        sentiment: { score: 0.94, label: "positive" },
        entities: [{ text: "AI platform", type: "product" }],
        intent: { category: "feedback", confidence: 0.89 }
      }
    },
    {
      id: 1,
      title: "Predictive Analytics",
      description: "Machine learning models for forecasting and trend analysis",
      icon: TrendingUp,
      color: "green",
      code: {
        javascript: `const prediction = await neuralflow.predict({
  model: "user_engagement",
  data: {
    user_activity: [45, 52, 38, 61, 49],
    content_type: "tutorial",
    time_of_day: "morning"
  }
});

console.log(prediction);
// Output: {
//   engagement_score: 0.87,
//   confidence: 0.92,
//   factors: ["content_quality", "timing", "user_history"]
// }`,
        python: `prediction = neuralflow.predict(
    model="user_engagement",
    data={
        "user_activity": [45, 52, 38, 61, 49],
        "content_type": "tutorial",
        "time_of_day": "morning"
    }
)

print(prediction)
# Output: {
#   "engagement_score": 0.87,
#   "confidence": 0.92,
#   "factors": ["content_quality", "timing", "user_history"]
# }`,
        curl: `curl -X POST "https://api.neuralflow.dev/v1/predict" \\
  -H "Authorization: Bearer YOUR_API_KEY"\ -H"Content-Type: application/json" \\
  -d '{
    "model": "user_engagement",
    "data": {
      "user_activity": [45, 52, 38, 61, 49],
      "content_type": "tutorial",
      "time_of_day": "morning"
    }
  }'`
      },
      result: {
        engagement_score: 0.87,
        confidence: 0.92,
        factors: ["content_quality", "timing", "user_history"]
      }
    },
    {
      id: 2,
      title: "Computer Vision",
      description: "Image recognition, object detection, and visual content analysis",
      icon: Eye,
      color: "purple",
      code: {
        javascript: `const analysis = await neuralflow.vision.analyze({
  image_url: "https://example.com/product.jpg",
  features: ["objects", "text", "faces", "colors"]
});

console.log(analysis);
// Output: {
//   objects: [{ name: "laptop", confidence: 0.96, bbox: [10, 20, 300, 200] }],
//   text: [{ content: "MacBook Pro", confidence: 0.94 }],
//   dominant_colors: ["#1a1a1a", "#ffffff", "#0066cc"]
// }`,
        python: `analysis = neuralflow.vision.analyze(
    image_url="https://example.com/product.jpg",
    features=["objects", "text", "faces", "colors"]
)

print(analysis)
# Output: {
#   "objects": [{"name": "laptop", "confidence": 0.96, "bbox": [10, 20, 300, 200]}],
#   "text": [{"content": "MacBook Pro", "confidence": 0.94}],
#   "dominant_colors": ["#1a1a1a", "#ffffff", "#0066cc"]
# }`,
        curl: `curl -X POST "https://api.neuralflow.dev/v1/vision/analyze" \\
  -H "Authorization: Bearer YOUR_API_KEY"\ -H"Content-Type: application/json" \\
  -d '{
    "image_url": "https://example.com/product.jpg",
    "features": ["objects", "text", "faces", "colors"]
  }'`
      },
      result: {
        objects: [{ name: "laptop", confidence: 0.96, bbox: [10, 20, 300, 200] }],
        text: [{ content: "MacBook Pro", confidence: 0.94 }],
        dominant_colors: ["#1a1a1a", "#ffffff", "#0066cc"]
      }
    }
  ];

  const [selectedLanguage, setSelectedLanguage] = useState('javascript');

  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      {/* Hide scrollbar via CSS */}
      <style>{`.no-scrollbar::-webkit-scrollbar { display: none; }`}</style>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(0, 212, 255, 0.2) 2px, transparent 0), radial-gradient(circle at 75px 75px, rgba(57, 255, 20, 0.2) 2px, transparent 0)`,
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeInOnScroll>
          <motion.div 
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={sectionVariants}
          >
            <motion.h2 
              className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 dark:text-gray-100 mb-6"
              variants={itemVariants}
            >
              Intelligence in <span className="text-gradient">Action</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto"
              variants={itemVariants}
            >
              Experience the power of our AI capabilities through interactive demonstrations. See real code examples and live results across multiple programming languages.
            </motion.p>
          </motion.div>
        </FadeInOnScroll>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Enhanced Demo Selection */}
          <StaggeredContainer className="space-y-4" staggerDelay={0.1}>
            {demos.map((demo, index) => (
              <motion.button
                key={demo.id}
                onClick={() => setActiveDemo(index)}
                className={`w-full text-left p-6 rounded-lg border transition-all duration-300 relative overflow-hidden group ${
                  activeDemo === index
                    ? `bg-${demo.color}-100 dark:bg-opacity-20 border-${demo.color}-500 text-${demo.color}-600 dark:text-${demo.color}-300` 
                    : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-gray-400 dark:hover:border-gray-500 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: activeDemo === index 
                    ? `0 10px 30px rgba(0, 212, 255, 0.2)` 
                    : '0 5px 15px rgba(0, 0, 0, 0.1)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, rgba(0, 212, 255, 0.05), rgba(57, 255, 20, 0.05))`,
                  }}
                />
                
                <div className="flex items-start space-x-4 relative z-10">
                  <motion.div 
                    className={`p-3 rounded-lg transition-all duration-300 ${
                      activeDemo === index 
                        ? `bg-${demo.color}-200 dark:bg-opacity-10` 
                        : 'bg-white dark:bg-gray-700'
                    }`}
                    animate={activeDemo === index ? {
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, 0],
                    } : {}}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <demo.icon size={24} className={activeDemo === index ? `text-${demo.color}-600 dark:text-${demo.color}-300` : 'text-gray-600 dark:text-gray-400'} />
                  </motion.div>
                  <div className="flex-1">
                    <h3 className={`font-semibold mb-2 text-gray-900 dark:text-gray-100`}>{demo.title}</h3>
                    <p className="text-sm text-gray-700 dark:text-gray-300 opacity-80 none-scrollbar">{demo.description}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </StaggeredContainer>

          {/* Enhanced Code Demo */}
          <FadeInOnScroll delay={0.3} className="lg:col-span-2">
            <div className="space-y-6">
              {/* Enhanced Language Selector */}
              <motion.div 
                className="flex space-x-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                {['javascript', 'python', 'curl'].map((lang, index) => (
                  <motion.button
                    key={lang}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 capitalize relative overflow-hidden ${
                      selectedLanguage === lang
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                    }`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                  >
                    {selectedLanguage === lang && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-blue-400 to-green-400"
                        layoutId="activeLanguage"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">
                      {lang === 'curl' ? 'cURL' : lang}
                    </span>
                  </motion.button>
                ))}
              </motion.div>

              {/* Enhanced Code Block */}
              <motion.div 
                className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden relative"
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                {/* Animated border effect */}
                <motion.div
                  className="absolute inset-0 rounded-lg"
                  style={{
                    background: 'linear-gradient(45deg, transparent, rgba(0, 212, 255, 0.1), transparent)',
                  }}
                  animate={{
                    background: [
                      'linear-gradient(45deg, transparent, rgba(0, 212, 255, 0.1), transparent)',
                      'linear-gradient(135deg, transparent, rgba(57, 255, 20, 0.1), transparent)',
                      'linear-gradient(225deg, transparent, rgba(99, 102, 241, 0.1), transparent)',
                      'linear-gradient(315deg, transparent, rgba(0, 212, 255, 0.1), transparent)',
                    ],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                
                <div className="relative z-10">
                  <div className="bg-white dark:bg-gray-900 px-4 py-3 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-2">
                        <motion.div 
                          className="w-3 h-3 bg-red-500 rounded-full"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <motion.div 
                          className="w-3 h-3 bg-yellow-400 rounded-full"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                        />
                        <motion.div 
                          className="w-3 h-3 bg-green-500 rounded-full"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                        />
                      </div>
                      <span className="text-sm text-gray-700 dark:text-gray-300 ml-4">
                        {demos[activeDemo].title.toLowerCase().replace(/\s+/g, '_')}.{selectedLanguage === 'curl' ? 'sh' : selectedLanguage === 'javascript' ? 'js' : 'py'}
                      </span>
                    </div>
                    <motion.button 
                      className="text-gray-600 dark:text-gray-400 hover=text-gray-800 dark:hover:text-white transition-colors duration=200"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Copy size={16} />
                    </motion.button>
                  </div>
                  
                  <div className="p-6">
                    <motion.pre 
                      className="text-sm text-gray-900 dark:text-gray-100 font-mono overflow-x-auto no-scrollbar" style={{ overflowX: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none' }}
                      key={`${activeDemo}-${selectedLanguage}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <code>{demos[activeDemo].code[selectedLanguage]}</code>
                    </motion.pre>
                  </div>
                </div>
              </motion.div>

              {/* Enhanced Live Result */}
              <motion.div 
                className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-6 relative overflow-hidden"
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                {/* Pulse animation background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-green-100 dark:from-green-900 to-transparent"
                  animate={{
                    opacity: [0, 0.5, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                
                <div className="relative z-10">
                  <div className="flex items-center space-x=2 mb=4">
                    <motion.div 
                      className="w-2 h-2 bg-green-500 rounded-full"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.7, 1, 0.7],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                    <span className="text-sm ml-2 text-gray-900 dark:text-white">Live Result</span>
                  </div>
                  <motion.pre 
                    className="text-sm text-green-600 dark:text-green-300 font-mono"
                    key={activeDemo}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                  >
                    <code>{JSON.stringify(demos[activeDemo].result, null, 2)}</code>
                  </motion.pre>
                </div>
              </motion.div>
            </div>
          </FadeInOnScroll>
        </div>
      </div>
    </section>
  );
};

export default IntelligenceSection;
