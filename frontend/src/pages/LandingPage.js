import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Github, FileText, Sparkles, Target, TrendingUp, Zap } from "lucide-react";
import { Button } from "../components/ui/button";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0a0a0f] text-gray-100 overflow-hidden">
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-[500px] h-[500px] bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 -left-40 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-accent/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-6xl mx-auto"
          >
            {/* Navigation */}
            <nav className="flex justify-between items-center mb-20">
              <div className="flex items-center gap-2">
                <Sparkles className="w-8 h-8 text-primary" />
                <span className="text-2xl font-heading font-bold">NextStep</span>
              </div>
              <Button
                onClick={() => navigate("/analyze")}
                data-testid="nav-get-started-btn"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white glow-button shadow-lg shadow-primary/50"
              >
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </nav>

            {/* Hero Content - Split Layout */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
              {/* Left: Typography */}
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block"
                >
                  <span className="px-4 py-2 bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30 rounded-full text-sm font-mono backdrop-blur-sm">
                    ✨ Stop the confusion. Start learning smart.
                  </span>
                </motion.div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold leading-tight">
                  What Should I
                  <br />
                  <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-gradient">
                    Learn Next?
                  </span>
                </h1>

                <p className="text-xl text-gray-300 leading-relaxed">
                  Stuck after learning basics? We analyze your GitHub, skills, and resume to tell you{" "}
                  <span className="text-secondary font-semibold">exactly</span> what to learn next and what projects to build.
                </p>

                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={() => navigate("/analyze")}
                    data-testid="hero-cta-button"
                    size="lg"
                    className="bg-gradient-to-r from-primary via-accent to-primary hover:shadow-2xl hover:shadow-primary/50 text-white h-14 px-8 text-lg glow-button rounded-full transition-all duration-300 animate-gradient-x"
                  >
                    Analyze My Skills <Zap className="ml-2 w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    data-testid="how-it-works-btn"
                    onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                    className="h-14 px-8 text-lg border-2 border-primary/30 hover:bg-primary/10 hover:border-primary/50 rounded-full backdrop-blur-sm"
                  >
                    How It Works
                  </Button>
                </div>
              </div>

              {/* Right: Image with Floating Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1700474424608-e9b19ce41c2f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBzdHVkZW50JTIwY29kaW5nJTIwbGFwdG9wJTIwbmlnaHR8ZW58MHx8fHwxNzY3NTQwNjc5fDA&ixlib=rb-4.1.0&q=85"
                    alt="Student coding"
                    className="w-full h-auto rounded-2xl opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent"></div>
                </div>

                {/* Floating Glass Card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-8 left-8 right-8 glass-card p-6 rounded-xl"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <p className="font-mono text-sm text-gray-400">Skill Gained</p>
                      <p className="font-semibold text-lg">React Fundamentals</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <span className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full font-mono">+15% Job Ready</span>
                    <span className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full font-mono">7 days</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>

            {/* Features Section */}
            <div id="features" className="mb-32">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                  How It <span className="text-primary">Works</span>
                </h2>
                <p className="text-xl text-gray-400">Three inputs. One honest answer.</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Github className="w-8 h-8" />,
                    title: "GitHub Analysis",
                    description: "We scan your repos, languages, commit patterns, and project depth to understand your real skill level.",
                    color: "primary"
                  },
                  {
                    icon: <FileText className="w-8 h-8" />,
                    title: "Manual Input + Resume",
                    description: "Tell us what you know and upload your resume. We cross-check everything for accuracy.",
                    color: "secondary"
                  },
                  {
                    icon: <Target className="w-8 h-8" />,
                    title: "Reality Check",
                    description: "Get your actual job readiness score, skill gaps, and a personalized learning roadmap.",
                    color: "accent"
                  }
                ].map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="glass-card p-8 rounded-xl hover:border-primary/50 transition-colors"
                  >
                    <div className={`w-16 h-16 bg-${feature.color}/20 rounded-xl flex items-center justify-center mb-6 text-${feature.color}`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-4">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="glass-card p-12 rounded-2xl text-center"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Ready to Find Your <span className="text-primary">Next Step?</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Stop guessing. Get real feedback in minutes.
              </p>
              <Button
                onClick={() => navigate("/analyze")}
                data-testid="final-cta-button"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white h-14 px-12 text-lg glow-button rounded-full"
              >
                Start Free Analysis <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 mt-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="font-heading font-bold">NextStep</span>
            </div>
            <p className="text-sm text-gray-500">Helping developers find their next learning step.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
