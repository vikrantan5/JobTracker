import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Github, FileText, Sparkles, Upload, Loader2, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Checkbox } from "../components/ui/checkbox";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const COMMON_SKILLS = [
  "HTML/CSS", "JavaScript", "React", "Node.js", "Python", "Java", "C++",
  "SQL", "MongoDB", "Git", "REST APIs", "Express", "Django", "Flask",
  "TypeScript", "Vue.js", "Angular", "Next.js", "Tailwind CSS",
  "Redux", "PostgreSQL", "Docker", "AWS", "Firebase", "GraphQL"
];

const InputPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [githubUsername, setGithubUsername] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [targetRole, setTargetRole] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeText, setResumeText] = useState("");
  const [resumeUploading, setResumeUploading] = useState(false);

  const handleSkillToggle = (skill) => {
    setSelectedSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.endsWith('.pdf')) {
      toast.error("Please upload a PDF file");
      return;
    }

    setResumeFile(file);
    setResumeUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const response = await axios.post(`${API}/upload-resume`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setResumeText(response.data.text);
      toast.success("Resume uploaded successfully!");
    } catch (error) {
      console.error('Resume upload error:', error);
      toast.error("Failed to upload resume");
      setResumeFile(null);
    } finally {
      setResumeUploading(false);
    }
  };

  const handleAnalyze = async () => {
    if (!githubUsername && selectedSkills.length === 0 && !resumeText) {
      toast.error("Please provide at least one input: GitHub username, skills, or resume");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${API}/analyze/complete`, {
        github_username: githubUsername || null,
        skills: selectedSkills.length > 0 ? selectedSkills : null,
        target_role: targetRole || null,
        resume_text: resumeText || null
      });

      const identifier = response.data.user_identifier;
      toast.success("Analysis complete!");
      navigate(`/results/${identifier}`);
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error(error.response?.data?.detail || "Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
            Let's Analyze Your <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">Skills</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Provide your information below. The more you share, the more accurate your recommendations.
          </p>
        </motion.div>

        {/* Input Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card p-8 md:p-12 rounded-2xl space-y-8">
            {/* GitHub Input */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                  <Github className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <Label className="text-lg font-heading font-semibold">GitHub Username</Label>
                  <p className="text-sm text-gray-400">We'll analyze your repositories and contributions</p>
                </div>
              </div>
              <Input
                data-testid="github-username-input"
                placeholder="Enter your GitHub username"
                value={githubUsername}
                onChange={(e) => setGithubUsername(e.target.value)}
                className="bg-black/20 border-border h-12 text-lg font-mono focus:border-primary"
              />
            </div>

            <div className="border-t border-border/50"></div>

            {/* Skills Checklist */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <Label className="text-lg font-heading font-semibold">Your Skills</Label>
                  <p className="text-sm text-gray-400">Select all technologies you're comfortable with</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {COMMON_SKILLS.map((skill) => (
                  <div
                    key={skill}
                    data-testid={`skill-checkbox-${skill.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    onClick={() => handleSkillToggle(skill)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedSkills.includes(skill)
                        ? "bg-primary/20 border-primary"
                        : "bg-black/20 border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={selectedSkills.includes(skill)}
                        onCheckedChange={() => handleSkillToggle(skill)}
                      />
                      <span className="text-sm font-mono">{skill}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-border/50"></div>

            {/* Resume Upload */}
            <div className="space-y-4">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <Label className="text-lg font-heading font-semibold">Resume (Optional)</Label>
                  <p className="text-sm text-gray-400">Upload your resume for deeper analysis</p>
                </div>
              </div>
              <div
                data-testid="resume-upload-zone"
                className="border-2 neon-border rounded-xl p-8 text-center cursor-pointer transition-all hover:bg-black/20"
                onClick={() => document.getElementById('resume-upload').click()}
              >
                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf"
                  onChange={handleResumeUpload}
                  className="hidden"
                />
                {resumeUploading ? (
                  <Loader2 className="w-12 h-12 text-accent mx-auto mb-4 animate-spin" />
                ) : resumeFile ? (
                  <CheckCircle className="w-12 h-12 text-secondary mx-auto mb-4" />
                ) : (
                  <Upload className="w-12 h-12 text-accent mx-auto mb-4" />
                )}
                <p className="font-mono text-sm">
                  {resumeFile ? resumeFile.name : "Click to upload PDF"}
                </p>
              </div>
            </div>

            <div className="border-t border-border/50"></div>

            {/* Target Role */}
            <div className="space-y-4">
              <Label className="text-lg font-heading font-semibold">Target Role (Optional)</Label>
              <Input
                data-testid="target-role-input"
                placeholder="e.g., Full-Stack Developer, Frontend Engineer, Backend Developer"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="bg-black/20 border-border h-12 text-lg focus:border-primary"
              />
            </div>

            {/* Analyze Button */}
            <Button
              data-testid="analyze-button"
              onClick={handleAnalyze}
              disabled={loading}
              size="lg"
              className="w-full bg-gradient-to-r from-primary via-accent to-primary hover:shadow-2xl hover:shadow-primary/50 text-white h-14 text-lg glow-button rounded-full animate-gradient-x"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze My Skills <Sparkles className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default InputPage;
