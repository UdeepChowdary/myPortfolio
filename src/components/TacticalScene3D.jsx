import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import './TacticalScene3D.css';

gsap.registerPlugin(ScrollTrigger);

const SCENE_3D_TOGGLE_EVENT = 'portfolio:3dtoggle';

const detectWebGL = () => {
    if (typeof document === 'undefined') return false;
    const testCanvas = document.createElement('canvas');
    try {
        return Boolean(testCanvas.getContext('webgl2') || testCanvas.getContext('webgl'));
    } catch {
        return false;
    }
};

const CUBE_SPECS = [
    { size: 1.5, pos: [-2.4, -1.6, -1.2], redAccent: true, speed: 0.14 },
    { size: 1.15, pos: [2.8, 1.5, -1.6], redAccent: true, speed: -0.18 },
    { size: 0.9, pos: [4.2, -1.7, -0.8], redAccent: false, speed: 0.2 },
    { size: 1.35, pos: [-4.4, 1.8, -2.4], redAccent: false, speed: -0.12 },
    { size: 0.75, pos: [1.1, 2.4, -2.6], redAccent: false, speed: 0.22 },
    { size: 1.8, pos: [3.6, -2.5, -3.2], redAccent: false, speed: 0.08 },
    { size: 0.85, pos: [-1.4, 2.3, -2.1], redAccent: true, speed: -0.15 },
];

const TacticalScene3D = () => {
    const mountRef = useRef(null);
    const prefersReducedMotion = useReducedMotion();
    const { theme } = useTheme();
    const [isPaused, setIsPaused] = useState(Boolean(prefersReducedMotion));
    const [webglReady] = useState(detectWebGL);
    const pausedRef = useRef(Boolean(prefersReducedMotion));

    useEffect(() => {
        pausedRef.current = isPaused || Boolean(prefersReducedMotion);
    }, [isPaused, prefersReducedMotion]);

    useEffect(() => {
        const handleToggle = (event) => {
            if (typeof event.detail === 'boolean') {
                setIsPaused(event.detail);
            } else {
                setIsPaused((prev) => !prev);
            }
        };
        window.addEventListener(SCENE_3D_TOGGLE_EVENT, handleToggle);
        return () => window.removeEventListener(SCENE_3D_TOGGLE_EVENT, handleToggle);
    }, []);

    useEffect(() => {
        const container = mountRef.current;
        if (!container || !webglReady) return;

        const isLight = theme === 'light';
        const faceColor = isLight ? 0xefece6 : 0x131316;
        const edgeMuted = isLight ? 0xcbc7be : 0x26262a;
        const redAccent = isLight ? 0xd62424 : 0xe12d2d;
        const gridColor = isLight ? 0xd8d5cd : 0x1c1c20;

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                alpha: true,
                antialias: true,
                powerPreference: 'high-performance',
            });
        } catch {
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        container.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0.2, 10);

        const stageGroup = new THREE.Group();
        scene.add(stageGroup);

        // Subtle architectural depth grid positioned cleanly low in background
        const floorGrid = new THREE.GridHelper(28, 18, gridColor, gridColor);
        floorGrid.position.set(0, -4.1, -3);
        floorGrid.material.transparent = true;
        floorGrid.material.opacity = isLight ? 0.2 : 0.22;
        stageGroup.add(floorGrid);

        // Whisper-subtle matte ambient cubes so foreground typography stays unobstructed
        const disposables = [];
        const cubeMeshes = CUBE_SPECS.map((spec, idx) => {
            const boxGeo = new THREE.BoxGeometry(spec.size, spec.size, spec.size);
            const boxMat = new THREE.MeshBasicMaterial({
                color: faceColor,
                transparent: true,
                opacity: isLight ? 0.16 : 0.18,
            });
            const cube = new THREE.Mesh(boxGeo, boxMat);
            cube.position.set(...spec.pos);
            cube.rotation.set(idx * 0.4, idx * 0.6, 0);

            const edgesGeo = new THREE.EdgesGeometry(boxGeo);
            const edgesMat = new THREE.LineBasicMaterial({
                color: spec.redAccent ? redAccent : edgeMuted,
                transparent: true,
                opacity: spec.redAccent ? (isLight ? 0.18 : 0.22) : (isLight ? 0.24 : 0.3),
            });
            const wire = new THREE.LineSegments(edgesGeo, edgesMat);
            cube.add(wire);

            stageGroup.add(cube);
            disposables.push(boxGeo, boxMat, edgesGeo, edgesMat);

            return { cube, baseY: spec.pos[1], speed: spec.speed, phase: idx * 1.1 };
        });

        const pointer = { x: 0, y: 0 };
        const handleMouseMove = (event) => {
            pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
            pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        const gsapCtx = gsap.context(() => {
            if (prefersReducedMotion) return;

            gsap.timeline({
                scrollTrigger: {
                    trigger: document.body,
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 1.2,
                },
            })
                .to(camera.position, { z: 8.6, y: -0.35, duration: 0.5 }, 0)
                .to(stageGroup.rotation, { y: 0.45, duration: 1 }, 0)
                .to(camera.position, { z: 10.8, y: 0.1, duration: 0.5 }, 0.5);
        });

        let rafId = null;
        const clock = new THREE.Clock();
        let elapsed = 0;

        const renderLoop = () => {
            rafId = requestAnimationFrame(renderLoop);
            if (document.hidden) return;

            const delta = Math.min(clock.getDelta(), 0.05);

            if (!pausedRef.current) {
                elapsed += delta;
                cubeMeshes.forEach(({ cube, baseY, speed, phase }) => {
                    cube.rotation.y += delta * speed;
                    cube.rotation.x += delta * (speed * 0.6);
                    cube.position.y = baseY + Math.sin(elapsed * 0.8 + phase) * 0.14;
                });

                scene.rotation.y += (pointer.x * 0.08 - scene.rotation.y) * 0.04;
                scene.rotation.x += (-pointer.y * 0.05 - scene.rotation.x) * 0.04;
            }

            renderer.render(scene, camera);
        };

        renderLoop();

        return () => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            gsapCtx.revert();
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            floorGrid.geometry.dispose();
            floorGrid.material.dispose();
            disposables.forEach((item) => item.dispose());
            renderer.dispose();
            if (renderer.domElement && renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, [theme, prefersReducedMotion, webglReady]);

    return <div ref={mountRef} className="tactical-scene-3d" aria-hidden="true" />;
};

export default TacticalScene3D;
