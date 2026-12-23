import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, Cpu, Layers, GitBranch, ArrowRight } from 'lucide-react';
import { useModalBehavior } from '../hooks/useModalBehavior';
import './ArchitectureModal.css';

const ArchitectureModal = ({ project, isOpen, onClose }) => {
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);
    const [selectedStage, setSelectedStage] = useState(0);

    useModalBehavior({
        isOpen: Boolean(isOpen && project),
        onClose,
        containerRef: dialogRef,
        initialFocusRef: closeButtonRef,
    });

    if (!project || typeof document === 'undefined') return null;

    const pipeline = project.pipeline || [];
    const activeStage = pipeline[selectedStage] || pipeline[0];

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="arch-modal-overlay">
                    <motion.div
                        className="arch-modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    <motion.div
                        ref={dialogRef}
                        className="arch-modal-content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="arch-modal-title"
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 16 }}
                        transition={{ type: 'spring', damping: 26, stiffness: 320 }}
                    >
                        {/* Header bar */}
                        <div className="arch-modal-header">
                            <div className="arch-modal-header-meta">
                                <span className="arch-modal-badge">
                                    <Layers size={13} aria-hidden="true" />
                                    SYSTEM ARCHITECTURE SPEC
                                </span>
                                {project.award && (
                                    <span className="arch-modal-award">{project.award}</span>
                                )}
                            </div>

                            <button
                                ref={closeButtonRef}
                                type="button"
                                className="arch-modal-close"
                                onClick={onClose}
                                aria-label="Close dialog"
                            >
                                <X size={20} aria-hidden="true" />
                            </button>
                        </div>

                        {/* Title & metrics */}
                        <div className="arch-modal-headline">
                            <h2 id="arch-modal-title" className="arch-modal-title">
                                {project.title}
                            </h2>
                            {project.tagline && (
                                <p className="arch-modal-tagline">{project.tagline}</p>
                            )}
                            {project.metrics && (
                                <div className="arch-modal-metrics">
                                    <Cpu size={14} aria-hidden="true" className="arch-metrics-icon" />
                                    <span>{project.metrics}</span>
                                </div>
                            )}
                        </div>

                        <div className="arch-modal-body">
                            {/* Pipeline Section */}
                            {pipeline.length > 0 && (
                                <section className="arch-section" aria-labelledby="pipeline-section-heading">
                                    <div className="arch-section-header">
                                        <span className="arch-section-num">01</span>
                                        <h3 id="pipeline-section-heading" className="arch-section-title">
                                            END-TO-END PIPELINE TOPOLOGY
                                        </h3>
                                        <div className="arch-section-rule" />
                                    </div>

                                    {/* Visual sequence indicators */}
                                    <div className="arch-pipeline-nav" role="tablist" aria-label="Pipeline Stages">
                                        {pipeline.map((stage, idx) => {
                                            const isActive = idx === selectedStage;
                                            return (
                                                <button
                                                    key={stage.step || idx}
                                                    type="button"
                                                    role="tab"
                                                    aria-selected={isActive}
                                                    aria-controls={`pipeline-stage-panel-${idx}`}
                                                    id={`pipeline-stage-tab-${idx}`}
                                                    className={`arch-pipeline-step-btn ${isActive ? 'active' : ''}`}
                                                    onClick={() => setSelectedStage(idx)}
                                                >
                                                    <div className="arch-step-indicator">
                                                        <span className="arch-step-index">{stage.step || `0${idx + 1}`}</span>
                                                        <span className="arch-step-label">{stage.title}</span>
                                                    </div>
                                                    {idx < pipeline.length - 1 && (
                                                        <ArrowRight size={14} className="arch-step-arrow" aria-hidden="true" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Active stage detail spotlight */}
                                    {activeStage && (
                                        <div
                                            className="arch-pipeline-spotlight"
                                            role="tabpanel"
                                            id={`pipeline-stage-panel-${selectedStage}`}
                                            aria-labelledby={`pipeline-stage-tab-${selectedStage}`}
                                        >
                                            <div className="arch-spotlight-top">
                                                <span className="arch-spotlight-phase">
                                                    PHASE {activeStage.step || `0${selectedStage + 1}`}
                                                </span>
                                                <h4 className="arch-spotlight-title">{activeStage.title}</h4>
                                            </div>
                                            <p className="arch-spotlight-desc">{activeStage.description}</p>
                                        </div>
                                    )}
                                </section>
                            )}

                            {/* Architecture Specs Section */}
                            {project.architecture && project.architecture.length > 0 && (
                                <section className="arch-section" aria-labelledby="specs-section-heading">
                                    <div className="arch-section-header">
                                        <span className="arch-section-num">02</span>
                                        <h3 id="specs-section-heading" className="arch-section-title">
                                            ENGINEERING SPECIFICATIONS
                                        </h3>
                                        <div className="arch-section-rule" />
                                    </div>

                                    <ul className="arch-specs-list">
                                        {project.architecture.map((item, idx) => (
                                            <li key={idx} className="arch-spec-item">
                                                <span className="arch-spec-bullet">[{String(idx + 1).padStart(2, '0')}]</span>
                                                <span className="arch-spec-text">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            )}

                            {/* Tradeoffs Section */}
                            {project.tradeoffs && (
                                <section className="arch-section" aria-labelledby="tradeoffs-section-heading">
                                    <div className="arch-section-header">
                                        <span className="arch-section-num">03</span>
                                        <h3 id="tradeoffs-section-heading" className="arch-section-title">
                                            ARCHITECTURAL TRADEOFFS & SYSTEM CONSTRAINTS
                                        </h3>
                                        <div className="arch-section-rule" />
                                    </div>

                                    <div className="arch-tradeoff-card">
                                        <div className="arch-tradeoff-header">
                                            <GitBranch size={16} aria-hidden="true" className="arch-tradeoff-icon" />
                                            <span>DECISION LOG // DESIGN CONSTRAINTS</span>
                                        </div>
                                        <p className="arch-tradeoff-text">{project.tradeoffs}</p>
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Footer action links */}
                        <div className="arch-modal-footer">
                            <div className="arch-modal-actions">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                    >
                                        VIEW DEMO <ExternalLink size={14} aria-hidden="true" />
                                    </a>
                                )}
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-outline"
                                    >
                                        VIEW CODE <Github size={14} aria-hidden="true" />
                                    </a>
                                )}
                                <button
                                    type="button"
                                    className="btn btn-outline arch-dismiss-btn"
                                    onClick={onClose}
                                >
                                    CLOSE <X size={14} aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default ArchitectureModal;
