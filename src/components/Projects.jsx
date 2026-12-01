import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { ExternalLink, Github, Layers } from 'lucide-react';
import { projectsData } from '../data/projects';
import { useTheme } from '../hooks/useTheme';
import ArchitectureModal from './ArchitectureModal';
import './Projects.css';

const N = projectsData.length;
const IMAGE_WIDTH = 1400;
const IMAGE_HEIGHT = 788;

const StackedCard = ({ project, i, progress, theme, onOpenArchitecture }) => {
    // Each card shrinks and fades slightly as you scroll past it, creating depth
    const start = i / N;
    const end = 1;
    
    // Scale down by a maximum of 4% per card behind
    const targetScale = 1 - (((N - 1) - i) * 0.04);
    const scale = useTransform(progress, [start, end], [1, targetScale]);
    
    // Fade out slightly
    const targetOpacity = 1 - (((N - 1) - i) * 0.15);
    const opacity = useTransform(progress, [start, end], [1, targetOpacity]);

    // Offset each card slightly lower than the previous one so they create a visible "stack" edge
    const topOffset = `calc(var(--nav-height) + 120px + ${i * 25}px)`;

    return (
        <div 
            id={`project-${project.id}`}
            className="project-card-container" 
            style={{ 
                top: topOffset,
                zIndex: i + 1 
            }}
        >
            <motion.div 
                className="project-card-inner" 
                style={{ scale, opacity, transformOrigin: 'top center' }}
            >
                {/* Text column */}
                <div className="pc-left">
                    <div className="pc-meta-row">
                        <span className="pc-num">0{i + 1}</span>
                        {project.award && <span className="pc-award">{project.award}</span>}
                    </div>
                    <h3 className="pc-title">{project.title}</h3>
                    <p className="pc-tagline">{project.tagline}</p>
                    <p className="pc-desc">{project.description}</p>
                    <div className="pc-tags">
                        {project.tags.map((tag, idx) => (
                            <span key={idx} className="pc-tag">{tag}</span>
                        ))}
                    </div>
                    <div className="pc-links">
                        {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                VIEW DEMO <ExternalLink size={14} />
                            </a>
                        )}
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                                CODE <Github size={14} />
                            </a>
                        )}
                        <button
                            type="button"
                            className="btn btn-outline pc-btn-arch"
                            onClick={() => onOpenArchitecture(project)}
                            aria-haspopup="dialog"
                        >
                            ARCHITECTURE <Layers size={14} />
                        </button>
                    </div>
                </div>

                {/* Image column */}
                <div className="pc-right">
                    <div className="pc-img-frame">
                        {project.imageLight && project.imageDark ? (
                            <img
                                src={theme === 'light' ? project.imageLight : project.imageDark}
                                alt={`${project.title} interface`}
                                className="pc-img"
                                width={IMAGE_WIDTH}
                                height={IMAGE_HEIGHT}
                                loading="lazy"
                                decoding="async"
                            />
                        ) : project.image ? (
                            <img
                                src={project.image}
                                alt={`${project.title} interface`}
                                className="pc-img"
                                width={IMAGE_WIDTH}
                                height={IMAGE_HEIGHT}
                                loading="lazy"
                                decoding="async"
                            />
                        ) : (
                            <div className="pc-img-placeholder" />
                        )}
                    </div>
                    {project.metrics && <div className="pc-metrics">{project.metrics}</div>}
                </div>
            </motion.div>
        </div>
    );
};

const Projects = () => {
    const containerRef = useRef(null);
    const activeIndexRef = useRef(0);
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);
    const { theme } = useTheme();
    const lenis = useLenis();

    const jumpToProject = (projectId) => {
        const target = document.getElementById(`project-${projectId}`);
        if (!target) return;
        if (lenis) {
            lenis.scrollTo(target, { offset: -180, duration: 1.0 });
        } else {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        let idx = Math.floor(latest * N);
        if (idx >= N) idx = N - 1;
        if (idx < 0) idx = 0;
        // Scroll fires many times per card; only re-render when the card changes.
        if (idx !== activeIndexRef.current) {
            activeIndexRef.current = idx;
            setActiveIndex(idx);
        }
    });

    // Seamlessly hide section 2 header when crossing towards section 3 so it never overlaps section 3
    // Card 5 stacks completely as scrollYProgress reaches (N - 1) / N = 5/6 = 0.833.
    // Between 0.90 and 0.97, as Section 3 approaches, the header smoothly fades out and moves up.
    const headerOpacity = useTransform(scrollYProgress, [0.90, 0.97], [1, 0], { clamp: true });
    const headerY = useTransform(scrollYProgress, [0.90, 0.97], [0, -35], { clamp: true });
    const headerPointerEvents = useTransform(scrollYProgress, (v) => v > 0.95 ? 'none' : 'auto');

    return (
        <section id="projects" className="projects-section" ref={containerRef}>
            <motion.header 
                className="projects-header"
                style={{ 
                    opacity: headerOpacity, 
                    y: headerY,
                    pointerEvents: headerPointerEvents
                }}
            >
                <div className="projects-header-inner">
                    <div className="section-header projects-section-header">
                        <span className="section-number">02</span>
                        <h2 className="section-title">SELECTED WORK</h2>
                        <div className="section-header-rule" />
                    </div>

                    <div className="projects-progress">
                        <span className="progress-count">
                            {String(activeIndex + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
                        </span>
                        <div className="progress-ticks">
                            {projectsData.map((project, i) => (
                                <button
                                    key={project.id}
                                    type="button"
                                    className={`progress-tick ${i === activeIndex ? 'active' : ''}`}
                                    onClick={() => jumpToProject(project.id)}
                                    aria-label={`Jump to ${project.title}`}
                                    title={project.title}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </motion.header>

            <div className="project-cards-wrap">
                {projectsData.map((project, i) => (
                    <StackedCard 
                        key={project.id} 
                        project={project} 
                        i={i} 
                        progress={scrollYProgress} 
                        theme={theme}
                        onOpenArchitecture={setSelectedProject}
                    />
                ))}
            </div>

            <ArchitectureModal
                project={selectedProject}
                isOpen={Boolean(selectedProject)}
                onClose={() => setSelectedProject(null)}
            />
        </section>
    );
};

export default Projects;
