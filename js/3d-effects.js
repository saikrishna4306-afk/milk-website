/* ========================================
   Sri Lakshmi Fresh Milk - 3D Effects
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTiltCards();
  initParticles();
  init3DScrollReveal();
  initHero3DScene();
});

/* ========================================
   1. THREE.JS HERO 3D SCENE
   ======================================== */
function initHero3DScene() {
  const canvas = document.getElementById('hero3DCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const container = canvas.parentElement;
  let width = container.clientWidth;
  let height = container.clientHeight;

  // Scene
  const scene = new THREE.Scene();

  // Camera
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 1, 6);

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xffffff, 1.2);
  mainLight.position.set(3, 5, 4);
  scene.add(mainLight);

  const greenGlow = new THREE.PointLight(0x4caf50, 1.5, 12);
  greenGlow.position.set(-2, 0, 3);
  scene.add(greenGlow);

  const warmLight = new THREE.PointLight(0xffeedd, 0.8, 10);
  warmLight.position.set(2, 3, 2);
  scene.add(warmLight);

  // === Build Milk Bottle ===
  const bottleGroup = new THREE.Group();

  // Bottle body (cylinder)
  const bodyGeom = new THREE.CylinderGeometry(0.65, 0.7, 2.4, 32, 1, true);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.35,
    roughness: 0.05,
    metalness: 0.0,
    transmission: 0.6,
    thickness: 0.3,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    side: THREE.DoubleSide,
  });
  const body = new THREE.Mesh(bodyGeom, glassMat);
  body.position.y = 0;
  bottleGroup.add(body);

  // Bottom cap
  const bottomGeom = new THREE.CircleGeometry(0.7, 32);
  const bottomCap = new THREE.Mesh(bottomGeom, glassMat);
  bottomCap.rotation.x = Math.PI / 2;
  bottomCap.position.y = -1.2;
  bottleGroup.add(bottomCap);

  // Neck
  const neckGeom = new THREE.CylinderGeometry(0.35, 0.65, 0.8, 32, 1, true);
  const neck = new THREE.Mesh(neckGeom, glassMat);
  neck.position.y = 1.6;
  bottleGroup.add(neck);

  // Cap / lid
  const capGeom = new THREE.CylinderGeometry(0.38, 0.38, 0.25, 32);
  const capMat = new THREE.MeshStandardMaterial({
    color: 0x2e7d32,
    roughness: 0.3,
    metalness: 0.6,
  });
  const cap = new THREE.Mesh(capGeom, capMat);
  cap.position.y = 2.15;
  bottleGroup.add(cap);

  // Milk inside (slightly smaller cylinder)
  const milkGeom = new THREE.CylinderGeometry(0.6, 0.65, 2.0, 32);
  const milkMat = new THREE.MeshStandardMaterial({
    color: 0xfcf8f0,
    roughness: 0.4,
    metalness: 0.0,
    emissive: 0xfaf5e8,
    emissiveIntensity: 0.15,
  });
  const milk = new THREE.Mesh(milkGeom, milkMat);
  milk.position.y = -0.1;
  bottleGroup.add(milk);

  // Label band
  const labelGeom = new THREE.CylinderGeometry(0.68, 0.72, 0.8, 32, 1, true);
  const labelMat = new THREE.MeshStandardMaterial({
    color: 0x4caf50,
    roughness: 0.6,
    metalness: 0.1,
    emissive: 0x2e7d32,
    emissiveIntensity: 0.1,
  });
  const label = new THREE.Mesh(labelGeom, labelMat);
  label.position.y = 0.0;
  bottleGroup.add(label);

  // Gold accent ring on top of label
  const ringGeom = new THREE.TorusGeometry(0.69, 0.02, 8, 64);
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xd4a030,
    roughness: 0.2,
    metalness: 0.9,
  });
  const ring1 = new THREE.Mesh(ringGeom, goldMat);
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = 0.4;
  bottleGroup.add(ring1);

  const ring2 = ring1.clone();
  ring2.position.y = -0.4;
  bottleGroup.add(ring2);

  // Floating milk drops around the bottle
  const dropGeom = new THREE.SphereGeometry(0.08, 16, 16);
  const dropMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.2,
    metalness: 0.0,
    emissive: 0xfaf5e8,
    emissiveIntensity: 0.3,
  });

  const drops = [];
  for (let i = 0; i < 12; i++) {
    const drop = new THREE.Mesh(dropGeom, dropMat);
    const angle = (i / 12) * Math.PI * 2;
    const radius = 1.2 + Math.random() * 0.8;
    drop.position.set(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 3,
      Math.sin(angle) * radius
    );
    drop.scale.setScalar(0.5 + Math.random() * 1.0);
    drops.push({ mesh: drop, angle, radius, speed: 0.3 + Math.random() * 0.5, yOffset: drop.position.y });
    bottleGroup.add(drop);
  }

  scene.add(bottleGroup);
  bottleGroup.position.y = -0.3;

  // Mouse tracking
  let mouseX = 0, mouseY = 0;
  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  container.addEventListener('mouseleave', () => {
    mouseX = 0;
    mouseY = 0;
  });

  // Animation loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Auto-rotate
    bottleGroup.rotation.y = t * 0.4;

    // Float up/down
    bottleGroup.position.y = -0.3 + Math.sin(t * 0.8) * 0.15;

    // Mouse follow (gentle tilt)
    const targetRotX = mouseY * 0.2;
    const targetRotZ = -mouseX * 0.15;
    bottleGroup.rotation.x += (targetRotX - bottleGroup.rotation.x) * 0.05;
    bottleGroup.rotation.z += (targetRotZ - bottleGroup.rotation.z) * 0.05;

    // Animate drops
    drops.forEach((d, i) => {
      d.mesh.position.y = d.yOffset + Math.sin(t * d.speed + i) * 0.4;
      const newAngle = d.angle + t * 0.2;
      d.mesh.position.x = Math.cos(newAngle) * d.radius;
      d.mesh.position.z = Math.sin(newAngle) * d.radius;
    });

    // Green glow pulse
    greenGlow.intensity = 1.5 + Math.sin(t * 2) * 0.3;

    renderer.render(scene, camera);
  }

  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    width = container.clientWidth;
    height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });
}

/* ========================================
   2. 3D TILT CARDS
   ======================================== */
function initTiltCards() {
  const cards = document.querySelectorAll(
    '.feature-card, .product-card, .plan-card, .testimonial-card, .quality-card, .contact-info-card, .dash-card, .stat-card'
  );

  // Skip on touch devices for performance
  if ('ontouchstart' in window) return;

  cards.forEach(card => {
    card.classList.add('tilt-card');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;

      // Shine highlight follows cursor
      const shine = card.querySelector('.card-shine');
      if (shine) {
        shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.25) 0%, transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      const shine = card.querySelector('.card-shine');
      if (shine) {
        shine.style.background = 'transparent';
      }
    });

    // Add shine overlay element
    if (!card.querySelector('.card-shine')) {
      const shine = document.createElement('div');
      shine.className = 'card-shine';
      card.appendChild(shine);
    }
  });
}

/* ========================================
   3. FLOATING PARTICLES
   ======================================== */
function initParticles() {
  const particleContainers = document.querySelectorAll('.particles-container');

  particleContainers.forEach(container => {
    const count = parseInt(container.dataset.particleCount) || 20;

    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'floating-particle';

      // Randomize properties
      const size = 4 + Math.random() * 12;
      const left = Math.random() * 100;
      const animDuration = 8 + Math.random() * 15;
      const delay = Math.random() * 10;
      const opacity = 0.15 + Math.random() * 0.35;

      // Random type - circle or leaf shape
      const isLeaf = Math.random() > 0.6;

      particle.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-duration: ${animDuration}s;
        animation-delay: ${delay}s;
        opacity: ${opacity};
        ${isLeaf ? 'border-radius: 50% 0 50% 0;' : 'border-radius: 50%;'}
      `;

      container.appendChild(particle);
    }
  });
}

/* ========================================
   4. 3D SCROLL REVEAL
   ======================================== */
function init3DScrollReveal() {
  // Replace classic fade-in with 3D reveal
  const revealElements = document.querySelectorAll('.fade-in');

  // Assign stagger delays within groups
  const groups = new Map();
  revealElements.forEach(el => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });

  groups.forEach((children) => {
    children.forEach((child, index) => {
      child.classList.add('reveal-3d');
      child.style.transitionDelay = `${index * 0.1}s`;
    });
  });

  // Observer for 3D reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
}
