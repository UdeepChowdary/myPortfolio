import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ScrambleText from './ScrambleText';
import SectionHeader from './SectionHeader';
import './Skills.css';

const DISCIPLINES = [
    {
        number: '01',
        category: 'AI & INTELLIGENT SYSTEMS',
        headline: 'Computer Vision, RAG & Predictive Models',
        proof: 'Validated in MedLens, DevPilot AI v4, Derm.AI (2nd Runner-Up) & MindLearn AI',
        skills: [
            { name: 'Gemini API', role: 'Multimodal Agents & Vision', highlight: true },
            { name: 'Claude Code & LLMs', role: 'Prompt & Agentic Workflows', highlight: true },
            { name: 'ONNX Runtime & OpenCV', role: 'Spatial OCR & Local Ensembles', highlight: true },
            { name: 'Computer Vision', role: 'CLAHE, Tesseract & TTA Pipelines', highlight: false },
            { name: 'RAG & Vector Search', role: 'BM25 + Provenance Grounding', highlight: true },
            { name: 'PyTorch & Transformers', role: 'BiLSTM, BERT & Affective NLP', highlight: false },
            { name: 'Python AST & spaCy', role: 'Static Complexity & ATS Parsing', highlight: false },
            { name: 'Scikit-Learn', role: 'Predictive Classifiers', highlight: false }
        ]
    },
    {
        number: '02',
        category: 'FULL-STACK PLATFORMS',
        headline: 'High-Throughput Web & Reactive Systems',
        proof: 'Engineered in MedLens, DevPilot AI, CampusHub & AlgoViz Studio',
        skills: [
            { name: 'React 19 & Next.js', role: 'Next 15/16 App Router Systems', highlight: true },
            { name: 'Python', role: 'FastAPI, Pydantic v2 & Streamlit', highlight: true },
            { name: 'TypeScript', role: 'Type-Safe Client & Schemas', highlight: false },
            { name: 'PostgreSQL & MongoDB', role: 'Relational & NoSQL Clinical KBs', highlight: false },
            { name: 'Firebase & Firestore', role: 'Auth, Storage & Real-Time Sync', highlight: false },
            { name: 'Tailwind CSS', role: 'Responsive Design Systems', highlight: false },
            { name: 'Vite & Framer Motion', role: 'Low-Latency Bundling & Physics', highlight: false }
        ]
    },
    {
        number: '03',
        category: 'SYSTEMS, AIOps & FOUNDATIONS',
        headline: 'Autonomous Telemetry & Core Engineering',
        proof: '1st Place Winner (AI/ML Track) · IEEE Genesis 2026 for OpsPilot',
        skills: [
            { name: 'AIOps Automation', role: 'Predictive Anomaly Remediation', highlight: true },
            { name: 'DSA & Algorithms', role: 'Graphs, DP & Optimization', highlight: false },
            { name: 'Java & OOP', role: 'Object-Oriented Architecture', highlight: false },
            { name: 'SQL & MongoDB', role: 'Relational & Document DBMS', highlight: false },
            { name: 'Git & CI/CD', role: 'Branching & Automation', highlight: false },
            { name: 'Linux / POSIX CLI', role: 'Shell Scripting & Workflows', highlight: false }
        ]
    }
];

const Skills = () => {
    return (
        <section id="skills" className="skills-section">
            <div className="container">
                {/* 05 SECTION HEADER */}
                <SectionHeader number="05" title="CAPABILITIES" />

                {/* ARCHITECTURAL META BAR */}
                <div className="skills-meta-bar">
                    <span className="skills-meta-tag">
                        <ScrambleText text="[ SPEC SHEET // 2026 ]" />
                    </span>
                    <span className="skills-meta-center">APPLIED MACHINE LEARNING &amp; PRODUCTION RUNTIMES</span>
                    <span className="skills-meta-status">
                        <span className="skills-meta-dot" /> VERIFIED STACK
                    </span>
                </div>

                {/* EDITORIAL DISCIPLINE ROWS */}
                <div className="skills-matrix">
                    {DISCIPLINES.map((discipline, dIdx) => (
                        <motion.div 
                            key={discipline.number}
                            className="discipline-row"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5, delay: dIdx * 0.1 }}
                        >
                            {/* LEFT COLUMN: Number, Category, Proof */}
                            <div className="discipline-meta">
                                <div className="discipline-num-box">
                                    <span className="discipline-num">{discipline.number}</span>
                                    <span className="discipline-slash">/</span>
                                    <span className="discipline-category">{discipline.category}</span>
                                </div>
                                <div className="discipline-proof">
                                    <span className="proof-label">SOURCE</span>
                                    <p className="proof-text">{discipline.proof}</p>
                                </div>
                            </div>

                            {/* RIGHT COLUMN: Headline & Technical Grid */}
                            <div className="discipline-content">
                                <h3 className="discipline-headline">{discipline.headline}</h3>
                                
                                <div className="skills-grid">
                                    {discipline.skills.map((skill, sIdx) => {
                                        const remainder = discipline.skills.length % 3;
                                        const spanWide = (remainder === 2 && sIdx === 0) || (remainder === 1 && (sIdx === 0 || sIdx === 1));
                                        return (
                                            <motion.div 
                                                key={sIdx} 
                                                className={`skill-cell ${skill.highlight ? 'skill-cell--highlight' : ''} ${spanWide ? 'skill-cell--wide' : ''}`}
                                                initial={{ opacity: 0, y: 10 }}
                                                whileInView={{ opacity: 1, y: 0 }}
                                                viewport={{ once: true, amount: 0.1 }}
                                                transition={{ duration: 0.35, delay: Math.min(sIdx * 0.04, 0.25) }}
                                            >
                                                <div className="skill-cell-top">
                                                    <span className="skill-name">{skill.name}</span>
                                                    <ArrowUpRight size={13} className="skill-arrow" />
                                                </div>
                                                <span className="skill-role">{skill.role}</span>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
