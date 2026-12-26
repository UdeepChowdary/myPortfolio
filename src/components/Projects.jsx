import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Layers, Pause, Play, X } from 'lucide-react';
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
        const cardWidth = Math.max(255, Math.min(315, Math.round(viewportWidth * 0.78)));
        const cardHeight = Math.round((cardWidth - 22) / 1.6) + 60;
        const radius = Math.round((cardWidth + 56) / (2 * TAN_PI_N));
        return { cardWidth, cardHeight, stageHeight: cardHeight + 92, radius, perspective: 1350, tiltX: -4 };
    }
    if (viewportWidth < 1024) {
        const cardWidth = Math.max(320, Math.min(400, Math.round(viewportWidth * 0.46)));
        const cardHeight = Math.round((cardWidth - 22) / 1.6) + 66;
        const radius = Math.round((cardWidth + 100) / (2 * TAN_PI_N));
        return { cardWidth, cardHeight, stageHeight: cardHeight + 108, radius, perspective: 1750, tiltX: -4.8 };
    }
    const cardWidth = Math.max(390, Math.min(460, Math.round(viewportWidth * 0.315)));
    const cardHeight = Math.round((cardWidth - 22) / 1.6) + 68;
    const radius = Math.round((cardWidth + 170) / (2 * TAN_PI_N));
    return { cardWidth, cardHeight, stageHeight: cardHeight + 124, radius, perspective: 2150, tiltX: -5.4 };
};

const getProjectImage = (project, theme) => {
    if (project.imageLight && project.imageDark) {
        return theme === 'light' ? project.imageLight : project.imageDark;
    }
    return project.image || null;
};

const Projects = () => {
    const stageRef = useRef(null);
    const ringRef = useRef(null);
    const cardRefs = useRef([]);
    const ringFloorRef = useRef(null);
    const lastOpenedCardRef = useRef(null);
    const selectedProjectRef = useRef(null);
    const lastModalCloseRef = useRef(0);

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
    const [spotlightIndex, setSpotlightIndex] = useState(null);
    const [slideDirection, setSlideDirection] = useState(1);
    const [hasSwitchedInSpotlight, setHasSwitchedInSpotlight] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isAutoPaused, setIsAutoPaused] = useState(Boolean(prefersReducedMotion));
    const [isDragging, setIsDragging] = useState(false);
    const [metrics, setMetrics] = useState(() =>
        computeCylinderMetrics(typeof window !== 'undefined' ? window.innerWidth : 1440)
    );
    const metricsRef = useRef(metrics);
    const { theme } = useTheme();

    useEffect(() => {
        selectedProjectRef.current = selectedProject;
    }, [selectedProject]);

    const handleCloseModal = useCallback(() => {
        lastModalCloseRef.current = performance.now();
        setSelectedProject(null);
    }, []);

    const isSpotlightOpen = spotlightIndex !== null;
    const spotlightProject = isSpotlightOpen ? projectsData[spotlightIndex] : null;

    useEffect(() => {
        metricsRef.current = metrics;
    }, [metrics]);

    const resetRigElement = useCallback((el) => {
        const rig = el?.querySelector?.('.cylinder-card-rig');
        if (!rig) return;
        rig.style.setProperty('--hx', '0px');
        rig.style.setProperty('--hy', '0px');
        rig.style.setProperty('--ry', '0deg');
        rig.style.setProperty('--rx', '0deg');
        rig.style.setProperty('--hz', '0px');
        el.style.removeProperty('--card-sheen-y');
    }, []);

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
    // open inline spotlight, toggle pause, drag, open modal, or reduced motion)
    useEffect(() => {
        let rafId = null;
        let lastTime = performance.now();

        const step = (now) => {
            rafId = requestAnimationFrame(step);

            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;

            if (document.hidden) return;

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

            if (
                isDraggingRef.current ||
                isSpotlightOpen ||
                selectedProject ||
                isAutoPaused ||
                prefersReducedMotion
            ) {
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
    }, [prefersReducedMotion, isAutoPaused, isSpotlightOpen, selectedProject, applyCylinderTransforms]);

    const jumpToIndex = useCallback((idx, directionHint) => {
        const wrappedIdx = ((idx % N) + N) % N;
        const desiredAngle = -wrappedIdx * ANGLE_STEP;
        const delta = shortestAngleDelta(angleRef.current, desiredAngle);
        const nextTarget = angleRef.current + delta;

        if (directionHint) {
            setSlideDirection(directionHint);
        }

        if (isSpotlightOpen) {
            // Sync hidden cylinder immediately without spinning animations behind the card
            angleRef.current = desiredAngle;
            targetAngleRef.current = null;
            applyCylinderTransforms(desiredAngle);
            setHasSwitchedInSpotlight(true);
            setSpotlightIndex(wrappedIdx);
            activeIndexRef.current = wrappedIdx;
            setActiveIndex(wrappedIdx);
            return;
        }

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
    }, [prefersReducedMotion, applyCylinderTransforms, isSpotlightOpen]);

    const openSpotlight = useCallback((index) => {
        hoveredCardsRef.current.clear();
        pointerOverCardRef.current = false;
        cardRefs.current.forEach(resetRigElement);
        lastOpenedCardRef.current = cardRefs.current[index] || null;

        // Freeze cylinder immediately at the angle clicked — no competing spin behind spotlight
        targetAngleRef.current = null;
        setHasSwitchedInSpotlight(false);
        setSlideDirection(1);
        setSpotlightIndex(index);
        activeIndexRef.current = index;
        setActiveIndex(index);
    }, [resetRigElement]);

    const closeSpotlight = useCallback((restoreFocus = false) => {
        setSpotlightIndex(null);
        setHasSwitchedInSpotlight(false);
        dwellSecondsRef.current = 0.65;
        hoveredCardsRef.current.clear();
        pointerOverCardRef.current = false;
        if (restoreFocus && lastOpenedCardRef.current) {
            requestAnimationFrame(() => {
                lastOpenedCardRef.current?.focus?.({ preventScroll: true });
            });
        }
    }, []);

    // Keyboard shortcuts when inline spotlight is active (yields Escape to ArchitectureModal)
    useEffect(() => {
        if (!isSpotlightOpen) return;

        const handleWindowKey = (e) => {
            if (
                e.defaultPrevented ||
                selectedProjectRef.current ||
                document.querySelector('[role="dialog"][aria-modal="true"]') ||
                performance.now() - lastModalCloseRef.current < 180
            ) {
                return;
            }
            if (e.key === 'Escape') {
                e.preventDefault();
                closeSpotlight(true);
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                jumpToIndex(activeIndexRef.current + 1, 1);
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                jumpToIndex(activeIndexRef.current - 1, -1);
            }
        };

        window.addEventListener('keydown', handleWindowKey);
        return () => window.removeEventListener('keydown', handleWindowKey);
    }, [isSpotlightOpen, closeSpotlight, jumpToIndex]);

    const handlePointerDown = (e) => {
        if (isSpotlightOpen) return;
        if (e.button !== undefined && e.button !== 0) return;
        if (e.target.closest('a, button')) return;
        isDraggingRef.current = true;
        dragMovedRef.current = false;
        dragStartXRef.current = e.clientX;
        dragStartAngleRef.current = angleRef.current;
        targetAngleRef.current = null;
        setIsDragging(true);
    };

    const handlePointerMove = (e) => {
        if (isSpotlightOpen) return;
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

    const handlePointerUp = () => {
        if (!isDraggingRef.current) return;
        isDraggingRef.current = false;
        setIsDragging(false);
        if (dragMovedRef.current) {
            dwellSecondsRef.current = 0.9;
        }
    };

    const handleStageLeave = () => {
        pointerOverCardRef.current = false;
        hoveredCardsRef.current.clear();
        cardRefs.current.forEach(resetRigElement);
        handlePointerUp();
    };

    const handleCardClick = (index) => {
        if (dragMovedRef.current) {
            dragMovedRef.current = false;
            return;
        }
        openSpotlight(index);
    };

    const handleCardKeyDown = (e, index) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openSpotlight(index);
        }
    };

    const handleCardMouseMove = (e, projectId) => {
        if (prefersReducedMotion || isDraggingRef.current || isSpotlightOpen) return;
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
        resetRigElement(el);
    };

    const handleStageKeyDown = (e) => {
        if (isSpotlightOpen) return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            jumpToIndex(activeIndexRef.current + 1, 1);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            jumpToIndex(activeIndexRef.current - 1, -1);
        }
    };

    const effectivePaused = isAutoPaused || isSpotlightOpen || Boolean(prefersReducedMotion);
    const displayIndex = isSpotlightOpen ? spotlightIndex : activeIndex;

    const handleToggleAutoscroll = () => {
        if (isSpotlightOpen) {
            setIsAutoPaused(false);
            closeSpotlight();
            return;
        }
        setIsAutoPaused((prev) => !prev);
    };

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
                                onClick={handleToggleAutoscroll}
                                aria-label={effectivePaused ? 'Resume project autoscroll' : 'Pause project autoscroll'}
                            >
                                {effectivePaused ? <Play size={11} /> : <Pause size={11} />}
                                <span>{effectivePaused ? 'AUTO // PAUSED' : 'AUTO // ON'}</span>
                            </button>

                            <span className="progress-count">
                                {String(displayIndex + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
                            </span>

                            <div className="progress-ticks">
                                {projectsData.map((project, i) => (
                                    <button
                                        key={project.id}
                                        type="button"
                                        className={`progress-tick ${i === displayIndex ? 'active' : ''}`}
                                        onClick={() => jumpToIndex(i, i >= displayIndex ? 1 : -1)}
                                        aria-label={`Jump to ${project.title}`}
                                        title={project.title}
                                    />
                                ))}
                            </div>

                            <div className="progress-arrows">
                                <button
                                    type="button"
                                    className="progress-arrow-btn"
                                    onClick={() => jumpToIndex(displayIndex - 1, -1)}
                                    aria-label="Previous project"
                                >
                                    <ArrowLeft size={14} />
                                </button>
                                <button
                                    type="button"
                                    className="progress-arrow-btn"
                                    onClick={() => jumpToIndex(displayIndex + 1, 1)}
                                    aria-label="Next project"
                                >
                                    <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stage Shell: stable CSS Grid stack (zero layout jump on open/close) */}
                <div
                    className={`projects-stage-shell ${isSpotlightOpen ? 'has-spotlight' : ''}`}
                >
                    {/* 3D Cylindrical Stage (recedes smoothly via GPU opacity + scale only) */}
                    <div
                        ref={stageRef}
                        className={`projects-cylinder-stage ${isDragging ? 'is-dragging' : ''} ${isSpotlightOpen ? 'is-receded' : ''}`}
                        style={{
                            perspective: `${metrics.perspective}px`,
                            height: `${metrics.stageHeight}px`,
                        }}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerLeave={handleStageLeave}
                        onMouseLeave={handleStageLeave}
                        onPointerCancel={handlePointerUp}
                        onKeyDown={handleStageKeyDown}
                        tabIndex={isSpotlightOpen ? -1 : 0}
                        aria-hidden={isSpotlightOpen}
                        aria-label="Selected work 3D cylinder projects carousel. Use left and right arrow keys, drag to spin, or click a card to inspect details."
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
                                height: `${metrics.cardHeight}px`,
                                transform: `translateZ(${-metrics.radius}px) rotateX(${metrics.tiltX}deg) rotateY(0deg)`,
                            }}
                        >
                            {/* Subtle orbital cylinder base ring so the 3D loop reads immediately */}
                            <div
                                ref={ringFloorRef}
                                className="cylinder-orbital-ring"
                                aria-hidden="true"
                            />

                            {projectsData.map((project, index) => {
                                const imgSrc = getProjectImage(project, theme);
                                return (
                                    <article
                                        key={project.id}
                                        id={`project-${project.id}`}
                                        ref={(el) => { cardRefs.current[index] = el; }}
                                        className="project-hcard cylinder-card"
                                        role="button"
                                        tabIndex={isSpotlightOpen ? -1 : 0}
                                        aria-label={`Inspect ${project.title} project details`}
                                        aria-expanded={spotlightIndex === index}
                                        data-front={index === 0 ? 'true' : 'false'}
                                        style={{
                                            width: `${metrics.cardWidth}px`,
                                            height: `${metrics.cardHeight}px`,
                                            transform: `rotateY(${index * ANGLE_STEP}deg) translateZ(${metrics.radius}px)`,
                                        }}
                                        onClick={() => handleCardClick(index)}
                                        onKeyDown={(e) => handleCardKeyDown(e, index)}
                                        onMouseEnter={() => { hoveredCardsRef.current.add(project.id); pointerOverCardRef.current = true; }}
                                        onMouseMove={(e) => handleCardMouseMove(e, project.id)}
                                        onMouseLeave={(e) => resetCardTilt(e.currentTarget, project.id)}
                                        onPointerEnter={() => { hoveredCardsRef.current.add(project.id); pointerOverCardRef.current = true; }}
                                        onPointerLeave={(e) => resetCardTilt(e.currentTarget, project.id)}
                                    >
                                        <div className="cylinder-card-rig">
                                            {/* Contoured rounded 3D chassis layers matching exact 20px border-radius */}
                                            <span className="cylinder-layer cylinder-layer-3" aria-hidden="true" />
                                            <span className="cylinder-layer cylinder-layer-2" aria-hidden="true" />
                                            <span className="cylinder-layer cylinder-layer-1" aria-hidden="true" />
                                            <span className="cylinder-card-back" aria-hidden="true" />

                                            <div className="cylinder-card-front">
                                                <span className="cylinder-card-sheen" aria-hidden="true" />
                                                <div className="pc-img-frame">
                                                    {imgSrc ? (
                                                        <img
                                                            src={imgSrc}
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

                                                <div className="pc-caption-bar">
                                                    <div className="pc-caption-left">
                                                        <span className="pc-num">{String(index + 1).padStart(2, '0')}</span>
                                                        <h3 className="pc-title">{project.title}</h3>
                                                    </div>
                                                    <span className="pc-open-cue" aria-hidden="true">
                                                        VIEW <ArrowUpRight size={13} />
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>

                    {/* Inline Split Spotlight View */}
                    <AnimatePresence initial={false}>
                        {spotlightProject && (
                            <motion.div
                                key="spotlight-backdrop"
                                className="project-spotlight-layer"
                                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                                onClick={(e) => {
                                    if (e.target === e.currentTarget) closeSpotlight(false);
                                }}
                            >
                                <div className="container project-spotlight-container">
                                    <div
                                        className="project-spotlight-card"
                                        role="region"
                                        aria-label={`${spotlightProject.title} details`}
                                    >
                                        <AnimatePresence mode="wait" initial={false}>
                                            <motion.div
                                                key={spotlightProject.id}
                                                className="spotlight-split-grid"
                                                initial={
                                                    prefersReducedMotion || !hasSwitchedInSpotlight
                                                        ? false
                                                        : { opacity: 0, x: slideDirection * 22 }
                                                }
                                                animate={{ opacity: 1, x: 0 }}
                                                exit={
                                                    prefersReducedMotion
                                                        ? { opacity: 0 }
                                                        : { opacity: 0, x: slideDirection * -18 }
                                                }
                                                transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                                            >
                                                {/* LEFT: Enlarged Project Preview Image */}
                                                <div className="spotlight-media-col">
                                                    <div className="spotlight-img-frame">
                                                        {getProjectImage(spotlightProject, theme) ? (
                                                            <img
                                                                src={getProjectImage(spotlightProject, theme)}
                                                                alt={`${spotlightProject.title} preview`}
                                                                className="spotlight-img"
                                                                width={IMAGE_WIDTH}
                                                                height={IMAGE_HEIGHT}
                                                                decoding="async"
                                                            />
                                                        ) : (
                                                            <div className="pc-img-placeholder" />
                                                        )}
                                                    </div>
                                                    {spotlightProject.metrics && (
                                                        <div className="spotlight-metrics-bar">
                                                            {spotlightProject.metrics}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* RIGHT: Full Project Information */}
                                                <div className="spotlight-info-col">
                                                    <div className="spotlight-top-row">
                                                        <div className="pc-meta-row">
                                                            <span className="pc-num">
                                                                {String(spotlightIndex + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
                                                            </span>
                                                            {spotlightProject.award && (
                                                                <>
                                                                    <span className="pc-meta-sep" aria-hidden="true">/</span>
                                                                    <span className="pc-award">{spotlightProject.award}</span>
                                                                </>
                                                            )}
                                                        </div>

                                                        <button
                                                            type="button"
                                                            className="spotlight-close-btn"
                                                            onClick={() => closeSpotlight(false)}
                                                            aria-label="Close project details"
                                                            title="Close and resume reel (Esc)"
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </div>

                                                    <div className="spotlight-headings">
                                                        <h3 className="spotlight-title">{spotlightProject.title}</h3>
                                                        <p className="spotlight-tagline">{spotlightProject.tagline}</p>
                                                    </div>

                                                    <p className="spotlight-desc">{spotlightProject.description}</p>

                                                    <div className="pc-tags spotlight-tags">
                                                        {spotlightProject.tags.map((tag, idx) => (
                                                            <span key={idx} className="pc-tag">{tag}</span>
                                                        ))}
                                                    </div>

                                                    <div className="spotlight-actions">
                                                        {spotlightProject.link && (
                                                            <a
                                                                href={spotlightProject.link}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="btn btn-primary"
                                                            >
                                                                VIEW DEMO <ExternalLink size={14} />
                                                            </a>
                                                        )}
                                                        {spotlightProject.github && (
                                                            <a
                                                                href={spotlightProject.github}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="btn btn-outline"
                                                            >
                                                                CODE <Github size={14} />
                                                            </a>
                                                        )}
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline pc-btn-arch"
                                                            onClick={() => setSelectedProject(spotlightProject)}
                                                            aria-haspopup="dialog"
                                                        >
                                                            ARCHITECTURE <Layers size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="cylinder-hint" aria-hidden="true">
                    <span>
                        {isSpotlightOpen
                            ? '← → SWITCH PROJECT · ESC OR × TO RESUME CYLINDER'
                            : 'CLICK ANY CARD FOR DETAILS · DRAG OR ← → TO ROTATE'}
                    </span>
                </div>
            </div>

            <ArchitectureModal
                project={selectedProject}
                isOpen={Boolean(selectedProject)}
                onClose={handleCloseModal}
            />
        </section>
    );
};

export default Projects;
