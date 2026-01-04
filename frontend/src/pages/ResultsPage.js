import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import {
  Sparkles, ArrowRight, AlertTriangle, CheckCircle, Clock,
  TrendingUp, Target, BookOpen, Loader2, Github
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ResultsPage = () => {
  const { identifier } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);

  useEffect(() => {
    fetchAnalysis();
  }, [identifier]);

  const fetchAnalysis = async () => {
    try {
      const response = await axios.get(`${API}/analysis/${identifier}`);
      setAnalysis(response.data);
    } catch (error) {
      console.error('Error fetching analysis:', error);
      toast.error("Failed to load analysis");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-primary mx-auto mb-4 animate-spin" />
          <p className="text-xl text-gray-400 font-mono">Analyzing your profile...</p>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-400">Analysis not found</p>
          <Button onClick={() => navigate("/")} className="mt-4">Go Home</Button>
        </div>
      </div>
    );
  }

  const { reality_check, next_skill, project_recommendations, learning_path } = analysis;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#1a0a2e] to-[#0a0a0f] text-gray-100">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-2xl font-heading font-bold">NextStep</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Your Learning <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Roadmap</span>
          </h1>
          <p className="text-xl text-gray-400">
            Analyzed on {new Date(analysis.timestamp).toLocaleDateString()}
          </p>
        </motion.div>

        {/* Reality Check Section - Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 md:p-12 rounded-2xl mb-8"
          data-testid="reality-check-section"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center">
              <Target className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h2 className="text-3xl font-heading font-bold">Reality Check</h2>
              <p className="text-gray-400">Your honest skill assessment</p>
            </div>
          </div>

          {/* Score Gauges */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Skill Readiness</span>
                <span className="text-3xl font-heading font-bold text-primary" data-testid="skill-readiness-score">
                  {reality_check.skill_readiness_percentage}%
                </span>
              </div>
              <Progress value={reality_check.skill_readiness_percentage} className="h-3" />
              <p className="text-sm text-gray-400 font-mono">How well you know what you know</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Job Readiness</span>
                <span className="text-3xl font-heading font-bold text-secondary" data-testid="job-readiness-score">
                  {reality_check.job_readiness_percentage}%
                </span>
              </div>
              <Progress value={reality_check.job_readiness_percentage} className="h-3" />
              <p className="text-sm text-gray-400 font-mono">Ready for real-world work</p>
            </div>
          </div>

          {/* Overconfidence Warning */}
          {reality_check.is_overconfident && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-8" data-testid="overconfidence-warning">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Reality Check Alert</h3>
                  <p className="text-gray-300">
                    Your perceived skills might be higher than your actual implementation ability. Focus on building real projects.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Honest Assessment */}
          <div className="bg-black/30 rounded-xl p-6 mb-8">
            <p className="text-lg leading-relaxed text-gray-300" data-testid="honest-assessment">
              {reality_check.honest_assessment}
            </p>
          </div>

          {/* Strengths and Gaps */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-secondary" />
                Strengths
              </h3>
              <div className="space-y-2">
                {reality_check.strengths?.map((strength, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="text-secondary">✓</span>
                    <span className="text-gray-300">{strength}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-heading font-bold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-accent" />
                Skill Gaps
              </h3>
              <div className="space-y-2">
                {reality_check.gaps?.map((gap, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <span className="text-accent">→</span>
                    <span className="text-gray-300">{gap}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Next Skill Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 md:p-12 rounded-2xl mb-8 border-2 border-primary/30"
          data-testid="next-skill-section"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-7 h-7 text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-heading font-bold">{next_skill.skill_name}</h2>
              <p className="text-gray-400">Your next learning priority</p>
            </div>
            <Badge className="bg-primary/20 text-primary border-primary/20 text-lg px-4 py-2">
              {next_skill.priority}
            </Badge>
          </div>

          <p className="text-lg text-gray-300 mb-6" data-testid="next-skill-reason">
            {next_skill.reason}
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-accent">
              <Clock className="w-5 h-5" />
              <span className="font-mono">{next_skill.estimated_time}</span>
            </div>
          </div>
        </motion.div>

        {/* Project Recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-heading font-bold mb-6 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-secondary" />
            Project Ideas
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {project_recommendations?.map((project, idx) => (
              <div
                key={idx}
                data-testid={`project-card-${idx}`}
                className="glass-card p-6 rounded-xl hover:border-secondary/50 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-heading font-bold">{project.title}</h3>
                  <Badge
                    className={`${
                      project.difficulty === "easy"
                        ? "bg-secondary/20 text-secondary"
                        : project.difficulty === "medium"
                        ? "bg-accent/20 text-accent"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {project.difficulty}
                  </Badge>
                </div>

                <p className="text-gray-400 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies?.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {project.estimated_days} days
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-border/50">
                  <p className="text-sm text-gray-400 mb-2">You'll learn:</p>
                  <ul className="space-y-1">
                    {project.learning_outcomes?.slice(0, 2).map((outcome, oIdx) => (
                      <li key={oIdx} className="text-sm text-gray-500 flex items-start gap-2">
                        <span className="text-secondary">•</span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Learning Path */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="glass-card p-8 md:p-12 rounded-2xl mb-8"
          data-testid="learning-path-section"
        >
          <h2 className="text-3xl font-heading font-bold mb-8 flex items-center gap-3">
            <ArrowRight className="w-8 h-8 text-accent" />
            Your Learning Path
          </h2>

          <div className="space-y-6">
            {learning_path?.map((phase, idx) => (
              <div key={idx} className="relative pl-8 pb-8 border-l-2 border-primary/30 last:border-0">
                <div className="absolute left-0 top-0 w-4 h-4 -ml-2 rounded-full bg-primary border-4 border-[#030712]"></div>
                <div className="bg-black/30 rounded-xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="text-sm font-mono text-primary">{phase.phase}</span>
                      <h3 className="text-2xl font-heading font-bold mt-1">{phase.title}</h3>
                    </div>
                    <Badge className="bg-accent/20 text-accent border-accent/20">
                      {phase.duration}
                    </Badge>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-400 mb-2">Focus Areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {phase.focus_areas?.map((area, aIdx) => (
                        <span
                          key={aIdx}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-mono"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-black/50 rounded-lg p-4">
                    <p className="text-sm text-gray-400 mb-1">Milestone:</p>
                    <p className="text-gray-200">{phase.milestone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center"
        >
          <Button
            onClick={() => navigate("/analyze")}
            data-testid="reanalyze-button"
            size="lg"
            className="bg-gradient-to-r from-primary via-accent to-primary hover:shadow-2xl hover:shadow-primary/50 text-white h-14 px-12 text-lg glow-button rounded-full animate-gradient-x"
          >
            Analyze Again <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <p className="text-sm text-gray-500 mt-4">
            Come back in 30 days to track your progress
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPage;
