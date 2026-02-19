// Basic Three.js Scene Setup to mimic a 3D Game Environment

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f172a); // Dark blueish background
scene.fog = new THREE.Fog(0x0f172a, 10, 50);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 2); // Soft white light
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 10, 7);
directionalLight.castShadow = true;
scene.add(directionalLight);

// Ground (The Wasteland)
const planeGeometry = new THREE.PlaneGeometry(100, 100);
const planeMaterial = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.8,
    metalness: 0.2
});
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2;
plane.receiveShadow = true;
scene.add(plane);

// Grid Helper for "Tech" feel
const gridHelper = new THREE.GridHelper(100, 50, 0x3b82f6, 0x1e293b);
scene.add(gridHelper);

// Player (represented by a glowing cube)
const playerGeometry = new THREE.BoxGeometry(1, 1, 1);
const playerMaterial = new THREE.MeshStandardMaterial({
    color: 0xec4899,
    emissive: 0xec4899,
    emissiveIntensity: 0.5
});
const player = new THREE.Mesh(playerGeometry, playerMaterial);
player.position.y = 0.5;
player.castShadow = true;
scene.add(player);

// Camera positioning
camera.position.set(0, 5, 10);
camera.lookAt(player.position);

// Movement inputs
const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false
};

document.addEventListener('keydown', (event) => {
    if (keys.hasOwnProperty(event.code)) keys[event.code] = true;
});

document.addEventListener('keyup', (event) => {
    if (keys.hasOwnProperty(event.code)) keys[event.code] = false;
});

// Game Logic / Animation Loop
function animate() {
    requestAnimationFrame(animate);

    // Player Movement
    const speed = 0.1;
    if (keys.ArrowUp) player.position.z -= speed;
    if (keys.ArrowDown) player.position.z += speed;
    if (keys.ArrowLeft) player.position.x -= speed;
    if (keys.ArrowRight) player.position.x += speed;

    // Camera follow
    camera.position.x = player.position.x;
    camera.position.z = player.position.z + 10;
    camera.lookAt(player.position);

    // Simple idle animation (bobbing)
    player.position.y = 0.5 + Math.sin(Date.now() * 0.005) * 0.1;

    renderer.render(scene, camera);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Exit Button
document.getElementById('exit-btn').addEventListener('click', () => {
    window.location.href = 'main_menu.html';
});

// Start the loop
animate();
