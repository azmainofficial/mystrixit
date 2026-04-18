// 3D Show-Case Engine v1.0.2 - Refactored to force HMR reload
import React, { useRef, useMemo, Suspense, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox, Environment, ContactShadows, useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from './ThemeProvider';

// Resilient Logo Component - Manual loading to prevent R3F crashes on 404s
const ManualBrandTexture = ({ url, isDark }) => {
    const [texture, setTexture] = useState(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (!url) return;
        setFailed(false);
        const loader = new THREE.TextureLoader();
        loader.load(
            url,
            (tex) => {
                tex.colorSpace = THREE.SRGBColorSpace;
                setTexture(tex);
            },
            undefined,
            () => setFailed(true)
        );
    }, [url]);

    if (failed || !texture) {
        return <Text position={[0, 0, 0.052]} fontSize={0.2} color={isDark ? "#ffffff" : "#0f172a"} fontWeight="bold">?</Text>;
    }

    return (
        <mesh position={[0, 0, 0.052]}>
            <planeGeometry args={[0.45, 0.45]} />
            <meshStandardMaterial
                map={texture}
                transparent={true}
                emissive="#ffffff"
                emissiveMap={texture}
                emissiveIntensity={isDark ? 0.5 : 0.2}
            />
        </mesh>
    );
};

const ScreenMaterialSource = ({ url, aspect = 1 }) => {
    const texture = useTexture(url || '/logo.png');
    const materialRef = useRef();

    useMemo(() => {
        texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
        texture.matrixAutoUpdate = false;

        const imageAspect = texture.image ? texture.image.width / texture.image.height : 2;
        if (imageAspect > aspect) {
            texture.repeat.set(1, aspect / imageAspect);
            texture.offset.set(0, (1 - (aspect / imageAspect)) / 2);
        } else {
            texture.repeat.set(imageAspect / aspect, 1);
            texture.offset.set((1 - (imageAspect / aspect)) / 2, 0);
        }
    }, [texture, aspect]);

    useFrame((state) => {
        if (materialRef.current) {
            materialRef.current.emissiveIntensity = 0.4 + Math.sin(state.clock.getElapsedTime() * 2) * 0.3;
        }
    });

    return (
        <meshStandardMaterial
            ref={materialRef}
            map={texture}
            emissive="#ffffff"
            emissiveMap={texture}
            emissiveIntensity={0.6}
            transparent={true}
            side={THREE.DoubleSide}
        />
    );
};

const ShowcaseDevice = ({ children, active }) => {
    const group = useRef();

    useFrame((state, delta) => {
        if (!group.current) return;

        const targetScale = active ? 1 : 0;
        const targetOpacity = active ? 1 : 0;
        const targetY = active ? 0 : -2;

        group.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
        group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.05);

        group.current.traverse((child) => {
            if (child.material) {
                child.material.transparent = true;
                child.material.opacity = THREE.MathUtils.lerp(child.material.opacity || 0, targetOpacity, 0.08);
            }
        });

        if (active) {
            group.current.rotation.y += delta * 0.1;
        }
    });

    return <group ref={group} scale={[0, 0, 0]} position={[0, -2, 0]}>{children}</group>;
};

const FloatingTechIcon = ({ position, name, color, slug, isDark, scale = 1, active = false, index = 0 }) => {
    const iconUrl = slug ? `https://cdn.simpleicons.org/${slug}/white` : null;
    const iconGroup = useRef();

    useFrame((state) => {
        if (!iconGroup.current) return;

        const staggerThreshold = index * 0.08;
        // Logic for burst: pop from center when hub becomes active
        const targetScale = active ? scale : 0;
        const targetOpacity = active ? 1 : 0;
        const targetPos = active ? new THREE.Vector3(...position) : new THREE.Vector3(0, 0, 0);

        iconGroup.current.position.lerp(targetPos, 0.08);
        iconGroup.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

        iconGroup.current.traverse((child) => {
            if (child.material) {
                child.material.transparent = true;
                child.material.opacity = THREE.MathUtils.lerp(child.material.opacity || 0, targetOpacity, 0.1);
            }
        });
    });

    return (
        <group ref={iconGroup} position={[0, 0, 0]} scale={[0, 0, 0]}>
            <Float speed={2} rotationIntensity={1.5} floatIntensity={1}>
                <RoundedBox args={[0.7, 0.7, 0.1]} radius={0.08} smoothness={4}>
                    <meshStandardMaterial
                        color={color}
                        metalness={0.9}
                        roughness={0.1}
                        emissive={color}
                        emissiveIntensity={isDark ? 0.2 : 0.05}
                    />
                </RoundedBox>

                <ManualBrandTexture url={iconUrl} isDark={isDark} />

                <Text
                    position={[0, -0.55, 0]}
                    fontSize={0.14}
                    color={isDark ? "#ffffff" : "#0f172a"}
                    anchorX="center"
                    anchorY="middle"
                    fontWeight="bold"
                >
                    {name}
                </Text>
            </Float>
        </group>
    );
};

const LaptopModel = ({ position, color, screenUrl, scale = 1 }) => (
    <group position={position} rotation={[0.1, -0.4, 0]} scale={scale}>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <group position={[0, 0, 0]}>
                <RoundedBox args={[3.2, 2.22, 0.08]} radius={0.04} smoothness={4} position={[0, 1.1, 0]} rotation={[-0.2, 0, 0]}>
                    <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
                </RoundedBox>
                <mesh position={[0, 1.1, 0.045]} rotation={[-0.2, 0, 0]}>
                    <planeGeometry args={[3.0, 2.0]} />
                    <Suspense fallback={<meshStandardMaterial color="#000000" />}>
                        <ScreenMaterialSource url={screenUrl} aspect={1.5} />
                    </Suspense>
                </mesh>
            </group>
            <group position={[0, 0, 1.1]}>
                <RoundedBox args={[3.2, 0.15, 2.2]} radius={0.06} smoothness={4} position={[0, -0.05, 0]}>
                    <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
                </RoundedBox>
                <RoundedBox args={[2.8, 0.02, 1.2]} radius={0.01} smoothness={4} position={[0, 0.03, -0.2]}>
                    <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.8} />
                </RoundedBox>
                <RoundedBox args={[1, 0.01, 0.6]} radius={0.01} smoothness={4} position={[0, 0.03, 0.7]}>
                    <meshStandardMaterial color="#334155" metalness={0.3} roughness={0.5} />
                </RoundedBox>
            </group>
        </Float>
    </group>
);

const PhoneModel = ({ position, color, screenUrl, scale = 1 }) => (
    <group position={position} rotation={[0.1, 0.3, 0.2]} scale={scale}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.8}>
            <RoundedBox args={[0.7, 1.4, 0.1]} radius={0.06} smoothness={4}>
                <meshStandardMaterial color={color} metalness={1} roughness={0.05} />
            </RoundedBox>
            <mesh position={[0, 0, 0.055]}>
                <planeGeometry args={[0.62, 1.32]} />
                <Suspense fallback={<meshStandardMaterial color="#000000" />}>
                    <ScreenMaterialSource url={screenUrl} aspect={0.47} />
                </Suspense>
            </mesh>
        </Float>
    </group>
);

const DesktopModel = ({ position, color, screenUrl, scale = 1 }) => {
    const rgbLight = useRef();
    const glowMaterial = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (rgbLight.current) {
            // RGB cycling effect
            const r = Math.sin(t * 0.5) * 0.5 + 0.5;
            const g = Math.sin(t * 0.5 + 2) * 0.5 + 0.5;
            const b = Math.sin(t * 0.5 + 4) * 0.5 + 0.5;
            rgbLight.current.color.setRGB(r, g, b);
            rgbLight.current.intensity = 2 + Math.sin(t * 2) * 0.5;
        }
        if (glowMaterial.current) {
            glowMaterial.current.emissiveIntensity = 0.3 + Math.sin(t * 3) * 0.2;
        }
    });

    return (
        <group position={position} rotation={[0, 0, 0]} scale={scale}>
            <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
                {/* Gaming Monitor */}
                <group position={[0, 0.8, 0]}>
                    <RoundedBox args={[3.4, 2.1, 0.1]} radius={0.05} smoothness={4}>
                        <meshStandardMaterial color={color} metalness={0.95} roughness={0.05} />
                    </RoundedBox>
                    <mesh position={[0, 0, 0.055]}>
                        <planeGeometry args={[3.2, 1.9]} />
                        <Suspense fallback={<meshStandardMaterial color="#000000" />}>
                            <ScreenMaterialSource url={screenUrl} aspect={1.68} />
                        </Suspense>
                    </mesh>
                </group>

                {/* Monitor Stand */}
                <group position={[0, -0.3, 0]}>
                    <mesh rotation={[0, 0, 0]}>
                        <cylinderGeometry args={[0.1, 0.1, 1.0, 16]} />
                        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
                    </mesh>
                </group>

                {/* Monitor Base */}
                <RoundedBox args={[1.3, 0.1, 0.9]} radius={0.05} smoothness={4} position={[0, -0.85, 0]}>
                    <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
                </RoundedBox>

                {/* Gaming PC Tower Case */}
                <group position={[-2.2, -0.2, -0.3]} scale={0.7}>
                    {/* Main Tower Body */}
                    <RoundedBox args={[0.8, 2.2, 1.2]} radius={0.08} smoothness={4}>
                        <meshStandardMaterial
                            color="#1a1a1a"
                            metalness={0.85}
                            roughness={0.15}
                        />
                    </RoundedBox>

                    {/* RGB Glass Panel */}
                    <mesh position={[0.41, 0, 0]} rotation={[0, -0.3, 0]}>
                        <planeGeometry args={[1.8, 1.0]} />
                        <meshStandardMaterial
                            ref={glowMaterial}
                            color="#00ffff"
                            transparent={true}
                            opacity={0.15}
                            emissive="#00ffff"
                            emissiveIntensity={0.3}
                            metalness={0.9}
                            roughness={0.1}
                        />
                    </mesh>

                    {/* RGB Lighting Strip - Top */}
                    <mesh position={[0, 1.0, 0.5]}>
                        <boxGeometry args={[0.7, 0.05, 0.05]} />
                        <meshStandardMaterial
                            color="#ff00ff"
                            emissive="#ff00ff"
                            emissiveIntensity={2}
                        />
                    </mesh>

                    {/* RGB Lighting Strip - Bottom */}
                    <mesh position={[0, -1.0, 0.5]}>
                        <boxGeometry args={[0.7, 0.05, 0.05]} />
                        <meshStandardMaterial
                            color="#00ff00"
                            emissive="#00ff00"
                            emissiveIntensity={2}
                        />
                    </mesh>

                    {/* Dynamic RGB Point Light */}
                    <pointLight ref={rgbLight} position={[0, 0, 0.7]} intensity={1.5} distance={2.5} />

                    {/* Front Panel Details */}
                    <mesh position={[0.41, 0.8, 0]}>
                        <circleGeometry args={[0.08, 32]} />
                        <meshStandardMaterial
                            color="#0088ff"
                            emissive="#0088ff"
                            emissiveIntensity={1.5}
                        />
                    </mesh>
                </group>
            </Float>
        </group>
    );
};

const AIRhythmCore = ({ position, isDark, scale = 1 }) => {
    const light = useRef();
    const rings = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (light.current) {
            light.current.intensity = (isDark ? 2 : 1) + Math.sin(t * 4) * 0.5;
        }
        if (rings.current) {
            rings.current.children.forEach((ring, i) => {
                ring.rotation.z = t * (0.15 + i * 0.05);
                ring.rotation.x = Math.sin(t * 0.3 + i) * 0.2;
                ring.scale.setScalar(1 + Math.sin(t * 1.5 + i) * 0.03);
            });
        }
    });

    return (
        <group position={position} scale={scale}>
            <pointLight ref={light} distance={10} intensity={2} color="#3b82f6" />

            {[...Array(6)].map((_, i) => (
                <Float key={i} speed={1.5} rotationIntensity={0.5} floatIntensity={0.7}>
                    <mesh position={[Math.sin(i) * 0.4, Math.cos(i) * 0.4, Math.sin(i * 2) * 0.4]}>
                        <sphereGeometry args={[0.04, 16, 16]} />
                        <meshStandardMaterial
                            color="#60a5fa"
                            emissive="#60a5fa"
                            emissiveIntensity={isDark ? 4 : 2}
                        />
                    </mesh>
                </Float>
            ))}

            <group ref={rings}>
                {[1.4, 1.9, 2.4].map((radius, i) => (
                    <mesh key={i} rotation={[Math.PI / 2, 0, 0]}>
                        <torusGeometry args={[radius, 0.004, 16, 128]} />
                        <meshStandardMaterial
                            color="#3b82f6"
                            emissive="#3b82f6"
                            emissiveIntensity={isDark ? (8 - i * 2) : (4 - i)}
                            transparent
                            opacity={0.4}
                        />
                    </mesh>
                ))}
            </group>
        </group>
    );
};

const Scene = () => {
    const { viewport, size } = useThree();
    const { theme } = useTheme();
    const isDark = theme === 'dark';

    const [activeIndex, setActiveIndex] = useState(0);

    const isMobile = size.width < 768;
    const isTablet = size.width >= 768 && size.width < 1024;

    const responsiveScale = isMobile ? 0.65 : isTablet ? 1.1 : 1.35;
    const groupXPos = isMobile ? 0 : isTablet ? viewport.width * 0.1 : viewport.width * 0.18;
    const groupYPos = isMobile ? -viewport.height * 0.82 : 0;

    const deviceColors = !isDark ? {
        laptop: '#afb1b4', phone: '#8e9599', desktop: '#202020'
    } : {
        laptop: '#475569', phone: '#022157', desktop: '#00173f'
    };

    const techStack = [
        { hub: 0, name: 'React', color: '#61dafb', slug: 'react', pos: [-4.5, 2.8, -0.5] },
        { hub: 0, name: 'Next.js', color: isDark ? '#ffffff' : '#000000', slug: 'nextdotjs', pos: [-3.5, 5.2, -1] },
        { hub: 0, name: 'Node.js', color: '#339933', slug: 'nodedotjs', pos: [3.5, 5.2, -1] },
        { hub: 0, name: 'Tailwind', color: '#06b6d4', slug: 'tailwindcss', pos: [4.5, 2.8, -0.5] },
        { hub: 0, name: 'Vite', color: '#646cff', slug: 'vite', pos: [0, 5.8, -1.5] },
        { hub: 0, name: 'TypeScript', color: '#3178c6', slug: 'typescript', pos: [-5.5, 0.5, -1] },
        { hub: 0, name: 'Redux', color: '#764abc', slug: 'redux', pos: [5.5, 0.5, -1] },
        { hub: 0, name: 'GraphQL', color: '#e10098', slug: 'graphql', pos: [-2.2, 5.8, -1.5] },
        { hub: 0, name: 'Figma', color: '#f24e1e', slug: 'figma', pos: [2.2, 5.8, -1.5] },

        { hub: 1, name: 'Flutter', color: '#02569b', slug: 'flutter', pos: [-5.5, 1.2, -0.5] },
        { hub: 1, name: 'Git', color: '#f05032', slug: 'git', pos: [5.5, 1.2, -0.5] },
        { hub: 1, name: 'Three.js', color: isDark ? '#ffffff' : '#000000', slug: 'threedotjs', pos: [-3.5, -3.8, -1] },
        { hub: 1, name: 'Linux', color: '#fcc624', slug: 'linux', pos: [3.5, -3.8, -1] },
        { hub: 1, name: 'Swift', color: '#f05138', slug: 'swift', pos: [-3.5, 3.8, -1] },
        { hub: 1, name: 'Kotlin', color: '#7f52ff', slug: 'kotlin', pos: [3.5, 3.8, -1] },
        { hub: 1, name: 'Firebase', color: '#ffca28', slug: 'firebase', pos: [-5.5, -1.5, -1] },
        { hub: 1, name: 'Supabase', color: '#3ecf8e', slug: 'supabase', pos: [5.5, -1.5, -1] },

        { hub: 2, name: 'Laravel', color: '#ff2d20', slug: 'laravel', pos: [5.5, 2.5, -0.5] },
        { hub: 2, name: 'Python', color: '#3776ab', slug: 'python', pos: [-5.5, 2.5, -0.5] },
        { hub: 2, name: 'Node.js', color: '#339933', slug: 'nodedotjs', pos: [3.5, 5.2, -1] },
        { hub: 2, name: 'Docker', color: '#2496ed', slug: 'docker', pos: [0, 5.8, -1] },
        { hub: 2, name: 'Kubernetes', color: '#326ce5', slug: 'kubernetes', pos: [-3.8, 4.2, -1] },
        { hub: 2, name: 'PostgreSQL', color: '#4169e1', slug: 'postgresql', pos: [-5.5, -1.2, -1] },
        { hub: 2, name: 'Redis', color: '#dc382d', slug: 'redis', pos: [5.5, -1.2, -1] },
        { hub: 2, name: 'MongoDB', color: '#47a248', slug: 'mongodb', pos: [0, -3.5, -1] },
        { hub: 2, name: 'PyTorch', color: '#ee4c2c', slug: 'pytorch', pos: [-3.8, -3.2, -1] },
        { hub: 2, name: 'Tensorflow', color: '#ff6f00', slug: 'tensorflow', pos: [3.8, -3.2, -1] },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((current) => (current + 1) % 3);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <React.Fragment>
            <ambientLight intensity={isDark ? 1.5 : 2.5} />
            <spotLight position={[20, 30, 20]} angle={0.25} penumbra={1} intensity={isDark ? 5 : 10} castShadow />
            <directionalLight position={[-15, 15, 5]} intensity={isDark ? 3 : 2} color="#60a5fa" />
            <pointLight position={[0, 10, 10]} intensity={isDark ? 2.5 : 1.5} color="#ffffff" />

            <Suspense fallback={null}>
                <group position={[groupXPos, groupYPos, 0]} scale={responsiveScale}>
                    <AIRhythmCore position={[0, 0, -2]} isDark={isDark} />

                    <ShowcaseDevice active={activeIndex === 0}>
                        <LaptopModel position={[0, -1.3, 0]} color={deviceColors.laptop} scale={1.15} />
                    </ShowcaseDevice>

                    <ShowcaseDevice active={activeIndex === 1}>
                        <PhoneModel position={[0, 0, 0]} color={deviceColors.phone} scale={2.5} />
                    </ShowcaseDevice>

                    <ShowcaseDevice active={activeIndex === 2}>
                        <DesktopModel position={[0, 0.2, 0]} color={deviceColors.desktop} scale={1.0} />
                    </ShowcaseDevice>

                    {techStack.map((tech, i) => (
                        <FloatingTechIcon
                            key={`${tech.name}-${i}`}
                            index={i}
                            active={activeIndex === tech.hub}
                            position={[
                                tech.pos[0] * (isMobile ? 0.35 : 0.85),
                                tech.pos[1] * (isMobile ? 0.3 : 0.65),
                                tech.pos[2]
                            ]}
                            name={tech.name}
                            color={tech.color}
                            slug={tech.slug.replace('.', 'dot')}
                            isDark={isDark}
                            scale={isMobile ? 0.35 : 0.8}
                        />
                    ))}
                </group>
            </Suspense>

            <ContactShadows
                position={[groupXPos, -6.5, 0]}
                opacity={isDark ? 0.3 : 0.1}
                scale={45}
                blur={3.5}
                far={25}
                color={isDark ? "#000000" : "#334155"}
            />

            <Environment preset={isDark ? "night" : "city"} />
        </React.Fragment>
    );
};

const Showcase3D = () => {
    return (
        <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
            <Canvas shadows dpr={[1, 2]} camera={{ position: [2, 1, 15], fov: 48 }}>
                <Scene />
            </Canvas>
        </div>
    );
};

export default Showcase3D;
