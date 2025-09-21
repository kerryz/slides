import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';

// To prevent re-initialization
let sceneInitialized = false;
let renderer, camera;

export function initThreeScene() {
    const container = document.getElementById('threed-visual');
    if (!container) return;

    if (sceneInitialized) {
        // If already initialized, just handle resize
        if (renderer && camera && container.clientWidth > 0 && container.clientHeight > 0) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
        return;
    }

    if (container.clientWidth === 0 || container.clientHeight === 0) {
        // Don't initialize if the container has no size.
        // It will be initialized when the slide becomes active.
        return;
    }
    
    sceneInitialized = true;

    // Scene setup
    const scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(12, 40, -20);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 10;
    controls.maxDistance = 100;
    controls.target.set(12, 0, -20);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9); // Increased from 0.7
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.0); // Increased from 0.8
    directionalLight.position.set(30, 40, 20);
    scene.add(directionalLight);
    
    const articles = {
        'A4171 ': { color: 0x56B3E4, w: 10, h: 20, d: 0.6 },
        'A4171': { color: 0x0D5F65, w: 10, h: 20, d: 0.6 },
        'A4280': { color: 0xDE495A, w: 0.9, h: 29, d: 0.9 },
        'A7083': { color: 0xA593E0, w: 0.5, h: 11.4, d: 0.3 }
    };

    const stacks = [
        { type: 'A4171 ', count: 2, x: 0, z: 0 },
        { type: 'A4171', count: 2, x: 10.1, z: 0 },
        { type: 'A4280', count: 1, x: 20.2, z: 0 },
        { type: 'A4280', count: 1, x: 21.2, z: 0 },
        { type: 'A4280', count: 1, x: 22.2, z: 0 },
        { type: 'A4280', count: 1, x: 23.2, z: 0 },
        { type: 'A7083', count: 1, x: 0, z: -20.1, rotated: true },
        { type: 'A7083', count: 1, x: 0, z: -20.7, rotated: true }
    ];

    const allItems = [];
    let yOffset = {};

    const createAxesAndFloor = (font) => {
        const floorY = -0.1;

        // Truck bed floor
        const floorWidth = 24; // 2.4m
        const floorLength = 29; // 2.9m
        const floorGeometry = new THREE.PlaneGeometry(floorWidth, floorLength);
        const floorMaterial = new THREE.MeshStandardMaterial({ color: 0xf8fbff, metalness: 0.2, roughness: 0.6 });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = -Math.PI / 2;
        floor.position.set(floorWidth / 2, floorY, -floorLength / 2);
        scene.add(floor);

        // Axes and Labels
        const axisMaterial = new THREE.LineBasicMaterial({ color: 0x333333, linewidth: 2 });
        const textMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });

        // Width Axis (X)
        const widthAxisPoints = [new THREE.Vector3(0, 0, 1), new THREE.Vector3(floorWidth, 0, 1)];
        const widthAxisGeometry = new THREE.BufferGeometry().setFromPoints(widthAxisPoints);
        const widthAxis = new THREE.Line(widthAxisGeometry, axisMaterial);
        scene.add(widthAxis);

        const widthLabelGeometry = new TextGeometry('2.4m', { font: font, size: 0.8, height: 0.1 });
        widthLabelGeometry.center();
        const widthLabel = new THREE.Mesh(widthLabelGeometry, textMaterial);
        widthLabel.position.set(floorWidth / 2, 0, 2);
        widthLabel.rotation.x = -Math.PI / 2;
        scene.add(widthLabel);

        // Length Axis (Z)
        const lengthAxisPoints = [new THREE.Vector3(25, 0, 0), new THREE.Vector3(25, 0, -floorLength)];
        const lengthAxisGeometry = new THREE.BufferGeometry().setFromPoints(lengthAxisPoints);
        const lengthAxis = new THREE.Line(lengthAxisGeometry, axisMaterial);
        scene.add(lengthAxis);

        // Length Tick
        const tickPositionZ = -29;
        const tickPoints = [new THREE.Vector3(24.5, 0, tickPositionZ), new THREE.Vector3(25.5, 0, tickPositionZ)];
        const tickGeometry = new THREE.BufferGeometry().setFromPoints(tickPoints);
        const tick = new THREE.Line(tickGeometry, axisMaterial);
        scene.add(tick);

        const tickLabelGeometry = new TextGeometry('Flakmeter: 2.9', { font: font, size: 0.8, height: 0.1 });
        tickLabelGeometry.center();
        const tickLabel = new THREE.Mesh(tickLabelGeometry, textMaterial);
        tickLabel.position.set(29, 0, tickPositionZ);
        tickLabel.rotation.x = -Math.PI / 2;
        scene.add(tickLabel);
    };

    const loader = new FontLoader();
    loader.load('https://unpkg.com/three@0.155.0/examples/fonts/helvetiker_regular.typeface.json', (font) => {
        createAxesAndFloor(font);
        stacks.forEach(stack => {
            const spec = articles[stack.type];
            let currentY = 0;
            if (stack.baseStack) {
                currentY = yOffset[stack.baseStack];
            }

            for (let i = 0; i < stack.count; i++) {
                const geometry = new THREE.BoxGeometry(spec.w, spec.d, spec.h);
                const material = new THREE.MeshStandardMaterial({ 
                    color: spec.color, 
                    roughness: 0.3, // Reduced from 0.5 for more reflectivity
                    metalness: 0.1  // Added slight metalness for better color vibrancy
                });
                const mesh = new THREE.Mesh(geometry, material);
                
                const textGeo = new TextGeometry(stack.type, {
                    font: font, size: 0.6, height: 0.1,
                });
                textGeo.center();
                const textMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
                const textMesh = new THREE.Mesh(textGeo, textMat);

                const itemGroup = new THREE.Group();
                itemGroup.add(mesh);
                itemGroup.add(textMesh);
                
                textMesh.position.set(0, spec.d / 2 + 0.01, 0);
                textMesh.rotation.x = -Math.PI / 2;

                if (['A4280'].includes(stack.type) && !stack.rotated) {
                    textMesh.rotation.z = Math.PI / 2;
                }
                
                if (stack.rotated) {
                    mesh.rotation.y = Math.PI / 2;
                }
                
                const effW = stack.rotated ? spec.h : spec.w;
                const effH = stack.rotated ? spec.w : spec.h;
                
                itemGroup.position.set(stack.x + effW / 2, currentY + spec.d / 2, -effH/2 + stack.z);
                
                itemGroup.originalY = itemGroup.position.y;
                itemGroup.targetY = itemGroup.originalY;
                
                scene.add(itemGroup);
                allItems.push(itemGroup);
                currentY += spec.d + 0.1;
            }
            yOffset[stack.type] = currentY;
        });
    });


    // Animation and interaction
    let isExploded = false;
    const explosionFactor = 4.0;

    container.addEventListener('mouseenter', () => isExploded = true);
    container.addEventListener('mouseleave', () => isExploded = false);

    function animate() {
        requestAnimationFrame(animate);
        controls.update();

        allItems.forEach(item => {
            const targetY = isExploded ? item.originalY * explosionFactor : item.originalY;
            item.position.y += (targetY - item.position.y) * 0.1;
        });

        renderer.render(scene, camera);
    }

    // Handle window resize
    window.addEventListener('resize', () => {
        if (container.clientWidth > 0 && container.clientHeight > 0) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });

    animate();
}

// Initial call
initThreeScene();

// Add observer to re-init when slide becomes active
const containerForObserver = document.getElementById('threed-visual');
if (containerForObserver) {
    const slide = containerForObserver.closest('.slide-container');
    if (slide) {
        const observer = new MutationObserver((mutationsList) => {
            for (const mutation of mutationsList) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class' && slide.classList.contains('active')) {
                    // The slide is now active, so we should re-initialize/resize our scene.
                    initThreeScene();
                }
            }
        });
        observer.observe(slide, { attributes: true });
    }
} 