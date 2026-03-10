'use client';

import { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Stars, Environment, Html } from '@react-three/drei';
import * as THREE from 'three';

// ── Deterministic hash from string ──
function hashString(s: string): number {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
    return Math.abs(h);
}

// ── Keyword → emoji + shape map ──
const KEYWORD_MAP: Array<{ keywords: string[]; emoji: string; shape: string }> = [
    { keywords: ['phone', 'mobile', 'iphone', 'android', 'smartphone'], emoji: '📱', shape: 'box' },
    { keywords: ['laptop', 'computer', 'macbook', 'pc', 'notebook'], emoji: '💻', shape: 'box' },
    { keywords: ['book', 'article', 'read', 'novel', 'story'], emoji: '📚', shape: 'box' },
    { keywords: ['music', 'song', 'guitar', 'piano', 'album', 'spotify'], emoji: '🎵', shape: 'torus' },
    { keywords: ['game', 'gaming', 'minecraft', 'roblox', 'steam'], emoji: '🎮', shape: 'box' },
    { keywords: ['video', 'youtube', 'movie', 'film', 'netflix'], emoji: '🎬', shape: 'cylinder' },
    { keywords: ['food', 'eat', 'restaurant', 'cook', 'recipe'], emoji: '🍜', shape: 'sphere' },
    { keywords: ['coffee', 'cafe', 'drink', 'tea', 'boba'], emoji: '☕', shape: 'cylinder' },
    { keywords: ['car', 'vehicle', 'drive', 'auto', 'tesla'], emoji: '🚗', shape: 'box' },
    { keywords: ['travel', 'trip', 'flight', 'hotel', 'vacation'], emoji: '✈️', shape: 'octahedron' },
    { keywords: ['fashion', 'cloth', 'style', 'wear', 'outfit', 'dress'], emoji: '👗', shape: 'cone' },
    { keywords: ['shoe', 'sneaker', 'boot', 'adidas', 'nike'], emoji: '👟', shape: 'box' },
    { keywords: ['lipstick', 'makeup', 'cosmetic', 'beauty', 'son', 'rouge'], emoji: '💄', shape: 'cylinder' },
    { keywords: ['flower', 'plant', 'nature', 'garden', 'tree'], emoji: '🌸', shape: 'sphere' },
    { keywords: ['tool', 'code', 'app', 'software', 'library', 'framework'], emoji: '🔧', shape: 'box' },
    { keywords: ['react', 'vue', 'next', 'angular', 'svelte'], emoji: '⚛️', shape: 'torus' },
    { keywords: ['database', 'sql', 'redis', 'mongo', 'postgres'], emoji: '🗄️', shape: 'cylinder' },
    { keywords: ['star', 'top', 'best', 'favorite', 'awesome'], emoji: '⭐', shape: 'octahedron' },
    { keywords: ['art', 'design', 'figma', 'sketch', 'creative'], emoji: '🎨', shape: 'torus' },
    { keywords: ['sport', 'gym', 'fitness', 'run', 'yoga'], emoji: '🏋️', shape: 'sphere' },
];

function getMatchForName(name: string): { emoji: string; shape: string } {
    const lower = name.toLowerCase();
    for (const entry of KEYWORD_MAP) {
        if (entry.keywords.some((kw) => lower.includes(kw))) {
            return { emoji: entry.emoji, shape: entry.shape };
        }
    }
    // Deterministic fallback shape + emoji
    const fallbackEmojis = ['✨', '💎', '🌟', '🔮', '💠', '🎯', '🧲', '🪄'];
    const fallbackShapes = ['octahedron', 'torus', 'sphere', 'dodecahedron', 'box'];
    const h = hashString(name);
    return { emoji: fallbackEmojis[h % fallbackEmojis.length], shape: fallbackShapes[h % fallbackShapes.length] };
}

// ── Shape colors based on name hash ──
const PALETTES = [
    ['#7c3aed', '#a855f7'],
    ['#2563eb', '#60a5fa'],
    ['#059669', '#34d399'],
    ['#d97706', '#fbbf24'],
    ['#db2777', '#f472b6'],
    ['#0891b2', '#22d3ee'],
];

// ── 3D Shape mesh ──
function ShapeMesh({ shape, colors }: { shape: string; colors: string[] }) {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame(({ clock }) => {
        const t = clock.getElapsedTime();
        meshRef.current.rotation.x = t * 0.3;
        meshRef.current.rotation.y = t * 0.5;
    });

    const geometry = useMemo(() => {
        switch (shape) {
            case 'sphere': return new THREE.SphereGeometry(1, 64, 64);
            case 'torus': return new THREE.TorusGeometry(0.9, 0.35, 32, 100);
            case 'cylinder': return new THREE.CylinderGeometry(0.6, 0.6, 1.6, 64);
            case 'cone': return new THREE.ConeGeometry(0.8, 1.8, 64);
            case 'octahedron': return new THREE.OctahedronGeometry(1.1);
            case 'dodecahedron': return new THREE.DodecahedronGeometry(1.0);
            default: return new THREE.BoxGeometry(1.4, 1.4, 1.4);
        }
    }, [shape]);

    return (
        <mesh ref={meshRef} geometry={geometry}>
            <meshStandardMaterial
                color={colors[0]}
                roughness={0.15}
                metalness={0.75}
                envMapIntensity={2}
            />
        </mesh>
    );
}

// ── Scene content ──
function SceneContent({ name }: { name: string }) {
    const { emoji, shape } = useMemo(() => getMatchForName(name), [name]);
    const h = hashString(name);
    const colors = PALETTES[h % PALETTES.length];

    return (
        <>
            <Stars radius={80} depth={50} count={2000} factor={3} fade speed={0.4} />
            <ambientLight intensity={0.4} />
            <directionalLight position={[5, 6, 4]} intensity={1.5} color="#ffffff" />
            <pointLight position={[-4, -3, 3]} color={colors[0]} intensity={1.8} />
            <pointLight position={[4, -2, -4]} color={colors[1]} intensity={1.0} />

            <Suspense fallback={null}>
                <Float speed={1.3} rotationIntensity={0.1} floatIntensity={0.5}>
                    <ShapeMesh shape={shape} colors={colors} />
                </Float>

                {/* Emoji overlay in center of scene */}
                <Html center position={[0, 0, 1.6]} style={{ pointerEvents: 'none' }}>
                    <div style={{
                        fontSize: '2.5rem',
                        filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.6))',
                        userSelect: 'none',
                    }}>
                        {emoji}
                    </div>
                </Html>

                <Environment preset="city" />
            </Suspense>

            <OrbitControls
                enableZoom={false}
                enablePan={false}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={(Math.PI * 3) / 4}
                autoRotate
                autoRotateSpeed={0.8}
            />
        </>
    );
}

// ── Public component ──
export default function Scene3D({ name }: { name: string }) {
    const { emoji, shape } = useMemo(() => getMatchForName(name), [name]);
    const h = hashString(name);
    const colors = PALETTES[h % PALETTES.length];

    return (
        <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-gray-950">
            {/* Name label */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10">
                <span className="text-xs font-medium text-white/60 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                    {emoji} {name}
                </span>
            </div>

            <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }}>
                <SceneContent name={name} />
            </Canvas>
        </div>
    );
}
