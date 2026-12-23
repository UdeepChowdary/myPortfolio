import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Layers, Pause, Play } from 'lucide-react';
import { projectsData } from '../data/projects';
import { useTheme } from '../hooks/useTheme';
import ArchitectureModal from './ArchitectureModal';
import SectionHeader from './SectionHeader';
import './Projects.css';

const N = projectsData.length;
const ANGLE_STEP = 360 / N;
const TAN_PI_N = Math.tan(Math.PI / N);
const AUTOSPIN_DEG_PER_SEC = 11.5; // Smooth continuous revolution (~31s/loop)
const IMAGE_WIDTH = 1400;
const IMAGE_HEIGHT = 875;

const normalizeAngle180 = (deg) => {
    let a = ((deg % 360) + 360) % 360;
    if (a > 180) a -= 360;
    return a;
};

const shortestAngleDelta = (fromDeg, toDeg) => normalizeAngle180(toDeg - fromDeg);

const computeCylinderMetrics = (viewportWidth) => {
    if (viewportWidth < 640) {
        const cardWidth = Math.max(255, Math.min(310, Math.round(viewportWidth * 0.76)));
        const radius = Math.round((cardWidth + 56) / (2 * TAN_PI_N));
        return { cardWidth, radius, perspective: 1350, tiltX: -3.5 };
    }
    if (viewportWidth < 1024) {
        const cardWidth = Math.max(310, Math.min(380, Math.round(viewportWidth * 0.44)));
        const radius = Math.round((cardWidth + 100) / (2 * TAN_PI_N));
        return { cardWidth, radius, perspective: 1750, tiltX: -4.2 };
    }
    const cardWidth = Math.max(380, Math.min(440, Math.round(viewportWidth * 0.295)));
    const radius = Math.round((cardWidth + 165) / (2 * TAN_PI_N));
    return { cardWidth, radius, perspective: 2150, tiltX: -4.8 };
};

const Projects = () => {
    const stageRef = useRef(null);
    const ringRef = useRef(null);
    const cardRefs = useRef([]);
    const ringFloorRef = useRef(null);

    const angleRef = useRef(0);
    const targetAngleRef = useRef(null);
    const activeIndexRef = useRef(0);
    const hoveredCardsRef = useRef(new Set());
    const pointerOverCardRef = useRef(false);
    const isDraggingRef = useRef(false);
    const dragStartXRef = useRef(0);
    const dragStartAngleRef = useRef(0);
    const dragMovedRef = useRef(false);
    const dwellSecondsRef = useRef(0);

    const prefersReducedMotion = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isAutoPaused, setIsAutoPaused] = useState(Boolean(prefersReducedMotion));
    const [isDragging, setIsDragging] = useState(false);
    const [metrics, setMetrics] = useState(() =>
        computeCylinderMetrics(typeof window !== 'undefined' ? window.innerWidth : 1440)
    );
    const metricsRef = useRef(metrics);
    const { theme } = useTheme();

    useEffect(() => {
        metricsRef.current = metrics;
    }, [metrics]);

    const applyCylinderTransforms = useCallback((angleDeg) => {
        const ring = ringRef.current;
        const { radius, tiltX } = metricsRef.current;
        if (ring) {
            ring.style.transform = `translateZ(${-radius}px) rotateX(${tiltX}deg) rotateY(${angleDeg}deg)`;
        }
        if (ringFloorRef.current) {
            const floorSize = Math.round(radius * 2.08);
            ringFloorRef.current.style.width = `${floorSize}px`;
            ringFloorRef.current.style.height = `${floorSize}px`;
        }

        let closestIdx = 0;
        let closestAbs = 360;

        for (let i = 0; i < N; i += 1) {
            const baseAngle = i * ANGLE_STEP;
            const rel = normalizeAngle180(baseAngle + angleDeg);
            const absRel = Math.abs(rel);

            if (absRel < closestAbs) {
                closestAbs = absRel;
                closestIdx = i;
            }

            const el = cardRefs.current[i];
            if (!el) continue;

            // Studio lighting, smooth atmospheric falloff & dynamic specular sheen angle
            const frontFactor = Math.max(0, Math.cos((absRel * Math.PI) / 180));
            const opacity =
                absRel <= 28
                    ? 1
                    : absRel >= 90
                        ? 0
                        : Math.max(0, Math.pow(frontFactor, 0.85) * 1.15);
            const brightness = 0.56 + 0.44 * Math.pow(frontFactor, 0.75);
            const saturate = 0.65 + 0.35 * frontFactor;
            const sheenX = 50 + (rel / 90) * 65;

            el.style.transform = `rotateY(${baseAngle}deg) translateZ(${radius}px)`;
            el.style.setProperty('--card-opacity', String(Number(Math.min(1, opacity).toFixed(3))));
            el.style.setProperty('--card-sheen-x', `${sheenX.toFixed(1)}%`);
            el.style.setProperty(
                '--card-filter',
                absRel > 18
                    ? `brightness(${brightness.toFixed(3)}) saturate(${saturate.toFixed(3)})`
                    : 'none'
            );
            el.style.pointerEvents = absRel > 75 ? 'none' : 'auto';
            el.style.zIndex = String(Math.round(100 - absRel));
            el.dataset.front = absRel < ANGLE_STEP * 0.48 ? 'true' : 'false';
        }

        if (closestIdx !== activeIndexRef.current) {
            activeIndexRef.current = closestIdx;
            setActiveIndex(closestIdx);
        }
    }, []);

    // Keep radius & card width responsive to viewport size
    useEffect(() => {
        const updateMetrics = () => {
            const width = stageRef.current?.clientWidth || window.innerWidth;
            const next = computeCylinderMetrics(width);
            setMetrics((prev) =>
                prev.cardWidth === next.cardWidth && prev.radius === next.radius && prev.tiltX === next.tiltX
                    ? prev
                    : next
            );
        };

        updateMetrics();
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateMetrics) : null;
        if (ro && stageRef.current) {
            ro.observe(stageRef.current);
        }
        window.addEventListener('resize', updateMetrics);
        return () => {
            if (ro) ro.disconnect();
            window.removeEventListener('resize', updateMetrics);
        };
    }, []);

    // Apply initial & resized geometry immediately before paint
    useLayoutEffect(() => {
        applyCylinderTransforms(angleRef.current);
    }, [metrics, applyCylinderTransforms]);

    // Continuous 3D cylinder animation loop (pauses strictly on card hover,
    // toggle pause, drag, open modal, or reduced motion)
    useEffect(() => {
        let rafId = null;
        let lastTime = performance.now();

        const step = (now) => {
            rafId = requestAnimationFrame(step);

            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            if (document.hidden) return;

            // Smooth shortest-arc transition when user jumps via arrow/tick
            if (targetAngleRef.current !== null && !isDraggingRef.current) {
                if (prefersReducedMotion) {
                    angleRef.current = targetAngleRef.current;
                    targetAngleRef.current = null;
                } else {
                    const diff = targetAngleRef.current - angleRef.current;
                    if (Math.abs(diff) < 0.08) {
                        angleRef.current = targetAngleRef.current;
                        targetAngleRef.current = null;
                    } else {
                        angleRef.current += diff * Math.min(1, dt * 7.5);
                    }
                }
                applyCylinderTransforms(angleRef.current);
                return;
            }

            if (isDraggingRef.current || selectedProject || isAutoPaused || prefersReducedMotion) {
                return;
            }

            if (hoveredCardsRef.current.size > 0 || pointerOverCardRef.current) return;

            if (dwellSecondsRef.current > 0) {
                dwellSecondsRef.current = Math.max(0, dwellSecondsRef.current - dt);
                return;
            }

            angleRef.current -= dt * AUTOSPIN_DEG_PER_SEC;
            applyCylinderTransforms(angleRef.current);
        };

        rafId = requestAnimationFrame(step);
        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
        };
    }, [prefersReducedMotion, isAutoPaused, selectedProject, applyCylinderTransforms]);

    const jumpToIndex = useCallback((idx) => {
        const wrappedIdx = ((idx % N) + N) % N;
        const desiredAngle = -wrappedIdx * ANGLE_STEP;
        const delta = shortestAngleDelta(angleRef.current, desiredAngle);
        const nextTarget = angleRef.current + delta;

        if (prefersReducedMotion) {
            angleRef.current = nextTarget;
            targetAngleRef.current = null;
            applyCylinderTransforms(angleRef.current);
        } else {
            targetAngleRef.current = nextTarget;
            dwellSecondsRef.current = 1.2;
        }
        activeIndexRef.current = wrappedIdx;
        setActiveIndex(wrappedIdx);
    }, [prefersReducedMotion, applyCylinderTransforms]);

    const handlePointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        // Let clicks on links/buttons pass straight through
        if (e.target.closest('a, button')) return;
        isDraggingRef.current = true;
        dragMovedRef.current = false;
        dragStartXRef.current = e.clientX;
        dragStartAngleRef.current = angleRef.current;
        targetAngleRef.current = null;
        setIsDragging(true);
    };

    const handlePointerMove = (e) => {
        pointerOverCardRef.current = Boolean(e.target.closest?.('.project-hcard.cylinder-card'));
        if (!isDraggingRef.current) return;
        const dx = e.clientX - dragStartXRef.current;
        if (Math.abs(dx) > 5) {
            dragMovedRef.current = true;
        }
        const sensitivity = metrics.cardWidth < 340 ? 0.24 : 0.16;
        angleRef.current = dragStartAngleRef.current + dx * sensitivity;
        applyCylinderTransforms(angleRef.current);
    };

    const handleStageLeave = () => {
        pointerOverCardRef.current = false;
        hoveredCardsRef.current.clear();
        cardRefs.current.forEach((el) => {
            const rig = el?.querySelector?.('.cylinder-card-rig');
            if (!rig) return;
            rig.style.setProperty('--hx', '0px');
            rig.style.setProperty('--hy', '0px');
            rig.style.setProperty('--ry', '0deg');
            rig.style.setProperty('--rx', '0deg');
            rig.style.setProperty('--hz', '0px');
            el.style.removeProperty('--card-sheen-y');
        });
        handlePointerUp();
    };

    const handlePointerUp = () => {
        if (!isDraggingRef.current) return;
        isDraggingRef.current = false;
        setIsDragging(false);
        if (dragMovedRef.current) {
            dwellSecondsRef.current = 0.9;
        }
    };

    const handleCardMouseMove = (e, projectId) => {
        if (prefersReducedMotion || isDraggingRef.current) return;
        const rig = e.currentTarget.querySelector('.cylinder-card-rig');
        if (!rig) return;
        const rect = e.currentTarget.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        rig.style.setProperty('--hx', `${(nx * 10).toFixed(1)}px`);
        rig.style.setProperty('--hy', `${(ny * 8).toFixed(1)}px`);
        rig.style.setProperty('--ry', `${(nx * 10).toFixed(2)}deg`);
        rig.style.setProperty('--rx', `${(-ny * 8).toFixed(2)}deg`);
        rig.style.setProperty('--hz', '18px');
        e.currentTarget.style.setProperty('--card-sheen-x', `${(50 + nx * 90).toFixed(1)}%`);
        e.currentTarget.style.setProperty('--card-sheen-y', `${(50 + ny * 80).toFixed(1)}%`);
        hoveredCardsRef.current.add(projectId);
        pointerOverCardRef.current = true;
    };

    const resetCardTilt = (el, projectId) => {
        hoveredCardsRef.current.delete(projectId);
        const rig = el?.querySelector?.('.cylinder-card-rig');
        if (!rig) return;
        rig.style.setProperty('--hx', '0px');
        rig.style.setProperty('--hy', '0px');
        rig.style.setProperty('--ry', '0deg');
        rig.style.setProperty('--rx', '0deg');
        rig.style.setProperty('--hz', '0px');
        el.style.removeProperty('--card-sheen-y');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            jumpToIndex(activeIndexRef.current + 1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            jumpToIndex(activeIndexRef.current - 1);
        }
    };

    const effectivePaused = isAutoPaused || Boolean(prefersReducedMotion);

    return (
        <section id="projects" className="projects-section">
            <div className="projects-pin-viewport">
                <div className="container">
                    <div className="projects-header-bar">
                        <SectionHeader
                            number="02"
                            title="SELECTED WORK"
                            className="projects-section-header"
                        />

                        <div className="projects-progress">
                            <button
                                type="button"
                                className={`autoscroll-toggle ${effectivePaused ? 'is-paused' : ''}`}
                                onClick={() => setIsAutoPaused((prev) => !prev)}
                                aria-label={effectivePaused ? 'Resume project autoscroll' : 'Pause project autoscroll'}
                            >
                                {effectivePaused ? <Play size={11} /> : <Pause size={11} />}
                                <span>{effectivePaused ? 'AUTO // PAUSED' : 'AUTO // ON'}</span>
                            </button>

                            <span className="progress-count">
                                {String(activeIndex + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
                            </span>

                            <div className="progress-ticks">
                                {projectsData.map((project, i) => (
                                    <button
                                        key={project.id}
                                        type="button"
                                        className={`progress-tick ${i === activeIndex ? 'active' : ''}`}
                                        onClick={() => jumpToIndex(i)}
                                        aria-label={`Jump to ${project.title}`}
                                        title={project.title}
                                    />
                                ))}
                            </div>

                            <div className="progress-arrows">
                                <button
                                    type="button"
                                    className="progress-arrow-btn"
                                    onClick={() => jumpToIndex(activeIndex - 1)}
                                    aria-label="Previous project"
                                >
                                    <ArrowLeft size={14} />
                                </button>
                                <button
                                    type="button"
                                    className="progress-arrow-btn"
                                    onClick={() => jumpToIndex(activeIndex + 1)}
                                    aria-label="Next project"
                                >
                                    <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3D Cylindrical Stage */}
                <div
                    ref={stageRef}
                    className={`projects-cylinder-stage ${isDragging ? 'is-dragging' : ''}`}
                    style={{ perspective: `${metrics.perspective}px` }}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerLeave={handleStageLeave}
                    onMouseLeave={handleStageLeave}
                    onPointerCancel={handlePointerUp}
                    onKeyDown={handleKeyDown}
                    tabIndex={0}
                    aria-label="Selected work 3D cylinder projects carousel. Use left and right arrow keys or drag to spin."
                >
                    <div className="cylinder-stage-glow" aria-hidden="true" />
                    <div className="cylinder-stage-floor-shadow" aria-hidden="true" />
                    <div className="cylinder-edge-fade cylinder-edge-fade-left" aria-hidden="true" />
                    <div className="cylinder-edge-fade cylinder-edge-fade-right" aria-hidden="true" />
                    <div
                        ref={ringRef}
                        className="projects-cylinder-ring"
                        style={{
                            width: `${metrics.cardWidth}px`,
                            transform: `translateZ(${-metrics.radius}px) rotateX(${metrics.tiltX}deg) rotateY(0deg)`,
                        }}
                    >
                        {/* Subtle orbital cylinder base ring so the 3D loop reads immediately */}
                        <div
                            ref={ringFloorRef}
                            className="cylinder-orbital-ring"
                            aria-hidden="true"
                        />

                        {projectsData.map((project, index) => (
                            <article
                                key={project.id}
                                id={`project-${project.id}`}
                                ref={(el) => { cardRefs.current[index] = el; }}
                                className="project-hcard cylinder-card"
                                data-front={index === 0 ? 'true' : 'false'}
                                style={{
                                    width: `${metrics.cardWidth}px`,
                                    transform: `rotateY(${index * ANGLE_STEP}deg) translateZ(${metrics.radius}px)`,
                                }}
                                onMouseEnter={() => { hoveredCardsRef.current.add(project.id); pointerOverCardRef.current = true; }}
                                onMouseMove={(e) => handleCardMouseMove(e, project.id)}
                                onMouseLeave={(e) => resetCardTilt(e.currentTarget, project.id)}
                                onPointerEnter={() => { hoveredCardsRef.current.add(project.id); pointerOverCardRef.current = true; }}
                                onPointerLeave={(e) => resetCardTilt(e.currentTarget, project.id)}
                            >
                                <div className="cylinder-card-rig">
                                {/* Contoured rounded 3D chassis layers matching the exact 20px border-radius */}
                                <span className="cylinder-layer cylinder-layer-3" aria-hidden="true" />
                                <span className="cylinder-layer cylinder-layer-2" aria-hidden="true" />
                                <span className="cylinder-layer cylinder-layer-1" aria-hidden="true" />
                                <span className="cylinder-card-back" aria-hidden="true" />

                                <div className="cylinder-card-front">
                                <span className="cylinder-card-sheen" aria-hidden="true" />
                                <div className="pc-img-frame">
                                    {project.imageLight && project.imageDark ? (
                                        <img
                                            src={theme === 'light' ? project.imageLight : project.imageDark}
                                            alt={`${project.title} interface`}
                                            className="pc-img"
                                            width={IMAGE_WIDTH}
                                            height={IMAGE_HEIGHT}
                                            loading="eager"
                                            decoding="async"
                                            draggable="false"
                                        />
                                    ) : project.image ? (
                                        <img
                                            src={project.image}
                                            alt={`${project.title} interface`}
                                            className="pc-img"
                                            width={IMAGE_WIDTH}
                                            height={IMAGE_HEIGHT}
                                            loading="eager"
                                            decoding="async"
                                            draggable="false"
                                        />
                                    ) : (
                                        <div className="pc-img-placeholder" />
                                    )}
                                </div>

                                <div className="hcard-body">
                                    <div className="pc-meta-row">
                                        <span className="pc-num">{String(index + 1).padStart(2, '0')}</span>
                                        {project.award && (
                                            <>
                                                <span className="pc-meta-sep" aria-hidden="true">/</span>
                                                <span className="pc-award">{project.award}</span>
                                            </>
                                        )}
                                    </div>

                                    <div className="hcard-headings">
                                        <h3 className="pc-title">{project.title}</h3>
                                        <p className="pc-tagline">{project.tagline}</p>
                                    </div>

                                    <p className="pc-desc">{project.description}</p>

                                    <div className="pc-tags">
                                        {project.tags.slice(0, 4).map((tag, idx) => (
                                            <span key={idx} className="pc-tag">{tag}</span>
                                        ))}
                                    </div>

                                    <div className="pc-links">
                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-primary"
                                            >
                                                VIEW DEMO <ExternalLink size={13} />
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline"
                                            >
                                                CODE <Github size={13} />
                                            </a>
                                        )}
                                        <button
                                            type="button"
                                            className="btn btn-outline pc-btn-arch"
                                            onClick={() => setSelectedProject(project)}
                                            aria-haspopup="dialog"
                                        >
                                            ARCHITECTURE <Layers size={13} />
                                        </button>
                                    </div>
                                </div>
                                </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="cylinder-hint" aria-hidden="true">
                    <span>DRAG OR ← → TO ROTATE CYLINDER</span>
                </div>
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
