import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { CSS3DRenderer, CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js';

// ==========================================
// 1. CONTEÚDO DOS MODAIS
// ==========================================
const PORTFOLIO_DATA = {
  projetos: {
    icon: '',
    title: 'MEUS_SITES.EXE',
    html: `
      <p>Sites que eu criei. Clique para abrir e navegar:</p>
      <div class="card-grid">
        <div class="project-card">
          <h3>CMKT | Agência Criativa</h3>
          <p>Site institucional de uma agência criativa de branding, design e audiovisual.</p>
          <a class="project-link" href="https://cmkt-six.vercel.app/" target="_blank" rel="noopener">ABRIR SITE ↗</a>
        </div>
      </div>`
  }, sobre: {
    icon: '',
    title: 'README_BENJAMIN.TXT',
    html: `
      <p>Olá! Me chamo <strong>Benjamin</strong> e sou desenvolvedor <strong>Front-End</strong>, com foco em design criativo e código limpo.</p>
      <br>
      <div class="project-card" style="background:#F4F8FF;">
        <h3>Formação</h3>
        <p style="margin-top:8px;">Sou formado em <strong>Análise e Desenvolvimento de Sistemas</strong> pela <strong>Universidade Paulista</strong>.</p>
      </div>
      <br>
      <div class="project-card">
        <h3>Como me inspiro</h3>
        <ul style="margin-left:18px;margin-top:8px;">
          <li><strong>Moda & Cultura Pop</strong> — referências visuais retrô, pixel art, Y2K e design interativo.</li>
          <li><strong>Games & Mundos Criativos</strong> — observando interfaces, cores e experiências de usuário fora do comum.</li>
          <li><strong>Exploração Visual</strong> — testando novas paletas, microinterações e ideias diferentes a cada projeto.</li>
        </ul>
      </div>
      <br>
      <div class="project-card" style="background:#F4F8FF;">
        <h3>Linguagens & Tecnologias</h3>
        <div class="tag-row">
          <span class="sticker-tag">HTML5</span>
          <span class="sticker-tag">CSS3</span>
          <span class="sticker-tag">JavaScript</span>
          <span class="sticker-tag">TypeScript</span>
          <span class="sticker-tag">React</span>
          <span class="sticker-tag">Next.js</span>
          <span class="sticker-tag">Tailwind CSS</span>
          <span class="sticker-tag">Three.js</span>
          <span class="sticker-tag">Git</span>
        </div>
      </div>`
  }, skills: {
    icon: '',
    title: 'INVENTARIO_SKILLS.SYS',
    html: `
      <p>Stickers colecionáveis de tecnologias que uso no dia a dia:</p>
      <br>
      <h4>Front-End</h4>
      <div class="tag-row" style="margin-bottom:16px;">
        <span class="sticker-tag">HTML5</span><span class="sticker-tag">CSS3</span>
        <span class="sticker-tag">JS / TS</span><span class="sticker-tag">React</span>
        <span class="sticker-tag">Next.js</span><span class="sticker-tag">Vue.js</span>
        <span class="sticker-tag">Tailwind</span><span class="sticker-tag">Three.js</span>
      </div>
      <h4>Back-End & IA</h4>
      <div class="tag-row" style="margin-bottom:16px;">
        <span class="sticker-tag">Python</span><span class="sticker-tag">LangChain</span>
        <span class="sticker-tag">Node.js</span><span class="sticker-tag">PHP</span>
        <span class="sticker-tag">MySQL</span><span class="sticker-tag">PostgreSQL</span>
      </div>
      <h4>DevOps / Cloud</h4>
      <div class="tag-row">
        <span class="sticker-tag">Docker</span><span class="sticker-tag">Kubernetes</span>
        <span class="sticker-tag">Firebase</span><span class="sticker-tag">Supabase</span>
      </div>`
  },
  contato: {
    icon: '',
    title: 'MENSAGEM_DIRETA.MSG',
    html: `
      <p>Quer trocar uma ideia sobre desenvolvimento, freelas ou projetos criativos? Fale comigo por aqui:</p>
      <div class="contact-box">
        <div class="contact-item">
          <span>E-mail: seu-email@exemplo.com</span>
          <button class="y2k-btn" id="copy-email">COPIAR</button>
        </div>
        <a href="https://github.com/Benjamin100404" target="_blank" rel="noopener" class="contact-item">
          <span>GitHub: @Benjamin100404</span><span>ABRIR ↗</span>
        </a>
        <a href="mailto:seu-email@exemplo.com" class="contact-item">
          <span>Enviar e-mail</span><span>ABRIR ↗</span>
        </a>
        <a href="https://www.linkedin.com/in/benjamin-brito" target="_blank" rel="noopener" class="contact-item">
          <span>LinkedIn</span><span>ABRIR ↗</span>
        </a>
      </div>`
  },
  vibe: {
    icon: '',
    title: 'DREAM_PLAYER_2000.WAV',
    html: `
      <p>Modo <strong>Dreamcore × Heisei Retro</strong>.</p>
      <br>
      <button class="y2k-btn" id="modal-audio-btn">LIGAR / DESLIGAR DREAM_SYNTH</button>
      <br>
      <p>Trilha ambiente gerada em tempo real via <em>Web Audio API</em>, sem arquivos externos.</p>
      <br>
      <p>Inspirações: NewJeans (Y2K / Heisei), ILLIT (Dreamcore / Coquette), Olivia Rodrigo (experiência interativa).</p>
      <div class="tag-row">
        <span class="sticker-tag">Y2K Nostalgia</span>
        <span class="sticker-tag">Dreamcore Pastel</span>
        <span class="sticker-tag">Interactive 3D</span>
      </div>`
  }
};

// ==========================================
// 2. CENA
// ==========================================
const canvas = document.querySelector('#room-canvas');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0xCBE4F9, 0.02);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
const DEFAULT_CAM_POS = new THREE.Vector3(7.5, 6.2, 7.5);
const DEFAULT_TARGET = new THREE.Vector3(0, 1.2, 0);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

// Camada CSS3D para rodar o clipe do YouTube dentro da tela 3D do monitor esquerdo
const cssScene = new THREE.Scene();
const cssRenderer = new CSS3DRenderer();
cssRenderer.setSize(window.innerWidth, window.innerHeight);
cssRenderer.domElement.style.position = 'fixed';
cssRenderer.domElement.style.inset = '0';
cssRenderer.domElement.style.pointerEvents = 'none';
cssRenderer.domElement.style.zIndex = '2';
document.body.appendChild(cssRenderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.copy(DEFAULT_TARGET);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = true;     // botão direito (ou 2 dedos no touch) puxa para todos os lados
controls.screenSpacePanning = true;
controls.panSpeed = 0.9;
controls.minDistance = 1.4;    // permite aproximar bem para ver cada detalhe
controls.maxDistance = 14;     // não deixa fugir para o espaço vazio
controls.zoomSpeed = 0.9;
controls.rotateSpeed = 0.75;
controls.maxPolarAngle = Math.PI / 2.02;
controls.minPolarAngle = Math.PI / 12;
controls.minAzimuthAngle = 0.02;
controls.maxAzimuthAngle = Math.PI / 2 - 0.02;

// ==========================================
// 3. LUZES
// ==========================================
const ambientLight = new THREE.AmbientLight(0xFFF5FA, 0.85);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xFFE6F2, 1.05);
dirLight.position.set(6, 10, 4);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(1024, 1024);
dirLight.shadow.camera.left = -6; dirLight.shadow.camera.right = 6;
dirLight.shadow.camera.top = 6; dirLight.shadow.camera.bottom = -6;
scene.add(dirLight);

const blueRimLight = new THREE.PointLight(0x7CC6FE, 0.8, 12);
blueRimLight.position.set(-1.5, 4.5, -1.5);
scene.add(blueRimLight);

// ==========================================
// 4. QUARTO
// ==========================================
const roomGroup = new THREE.Group();
scene.add(roomGroup);

function createMat(color, roughness = 0.6, metalness = 0.1) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

// Paleta do projeto
const C = {
  pearl: 0xFFFDF9, pink: 0xFFB7D5, pinkSoft: 0xFFE3F0, lilac: 0xE4D9FF,
  sky: 0xCBE4F9, denim: 0x5B84B1, silver: 0xD8DEE9, ink: 0x23272F,
  mint: 0xBFE8D2, cream: 0xFFF1C9, blue: 0xA9D0F5
};

// ----- Helpers -----
function box(w, h, d, color, x, y, z, parent = roomGroup, rough = 0.75) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), createMat(color, rough, 0.03));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m); return m;
}
function rbx(w, h, d, r, color, x, y, z, parent = roomGroup, rough = 0.7) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), createMat(color, rough, 0.02));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m); return m;
}
function ball(sx, sy, sz, color, x, y, z, parent = roomGroup, basic = false) {
  const mat = basic ? new THREE.MeshBasicMaterial({ color }) : createMat(color, 0.8, 0);
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), mat);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = !basic;
  parent.add(m); return m;
}
function cyl(rt, rb2, h, color, x, y, z, parent = roomGroup, seg = 18) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb2, h, seg), createMat(color, 0.6, 0.05));
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
  parent.add(m); return m;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
function plane(w, h, tex, x, y, z, roty = 0, parent = roomGroup) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex }));
  m.position.set(x, y, z); m.rotation.y = roty;
  parent.add(m); return m;
}
function makePlant(x, y, z, s = 1, potColor = C.pink, leafColor = C.mint) {
  const g = new THREE.Group();
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.25, 16), createMat(potColor, 0.7, 0));
  pot.position.y = 0.125; g.add(pot);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), createMat(leafColor, 0.8, 0));
    leaf.scale.set(1, 2.2, 0.45);
    leaf.position.set(Math.cos(a) * 0.1, 0.42 + (i % 2) * 0.08, Math.sin(a) * 0.1);
    leaf.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7);
    g.add(leaf);
  }
  g.traverse((c) => { if (c.isMesh) c.castShadow = true; });
  g.position.set(x, y, z); g.scale.setScalar(s);
  roomGroup.add(g); return g;
}

// ----- Base, piso de madeira (amarração real com rejunte sombreado) e paredes -----
box(6, 0.3, 6, C.pearl, 0, -0.15, 0);
// Camada de rejunte/fundo de madeira bege-rosado sob as tábuas (evita linhas brancas entre as tábuas)
const subFloor = new THREE.Mesh(new THREE.BoxGeometry(5.72, 0.04, 5.72), createMat(0xAD8E80, 0.95, 0));
subFloor.position.set(0.14, 0.015, 0.14);
subFloor.receiveShadow = true;
roomGroup.add(subFloor);

// Textura sutil de veios de madeira clara bege-rosada (fiel à imagem)
function makeWoodMat(hex) {
  const tex = canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = hex; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(135, 95, 78, 0.065)';
    g.lineWidth = 2;
    for (let y = 4; y < h; y += 7) {
      g.beginPath(); g.moveTo(0, y);
      g.bezierCurveTo(w * 0.33, y + (y % 2 ? 2 : -2), w * 0.66, y - (y % 2 ? 2 : -2), w, y);
      g.stroke();
    }
  });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.76, metalness: 0.02 });
}
const plankMats = ['#E5C8BA', '#DFC0B2', '#E9CEC1', '#DABAB0'].map(makeWoodMat);

// Amarração real de piso de madeira: tábuas de comprimento padrão (1.9) alternadas 1/3 por fileira
const PLANK_LEN = 1.9;
const ROW_STEP = 0.475;
const GAP = 0.008;
let rowIdx = 0;
let plankIdx = 0;
for (let z = -2.7; z < 2.98; z += ROW_STEP) {
  const zEnd = Math.min(z + ROW_STEP, 3.0);
  const zd = zEnd - z - GAP;
  if (zd < 0.1) continue;
  const offset = (rowIdx % 3) * (PLANK_LEN / 3);
  for (let x = -2.7 - offset; x < 3.0; x += PLANK_LEN) {
    const x0 = Math.max(x, -2.7);
    const x1 = Math.min(x + PLANK_LEN, 3.0);
    const pw = x1 - x0 - GAP;
    if (pw > 0.06) {
      const p = new THREE.Mesh(
        new RoundedBoxGeometry(pw, 0.08, zd, 2, 0.018),
        plankMats[(plankIdx++ + rowIdx) % plankMats.length]
      );
      p.position.set((x0 + x1) / 2, 0.036, (z + zEnd) / 2);
      p.receiveShadow = true;
      roomGroup.add(p);
    }
  }
  rowIdx++;
}
box(0.3, 4.2, 6, 0xDDF2FA, -2.85, 2.1, 0, roomGroup, 0.85);   // parede esquerda
box(6, 4.2, 0.3, 0xDDF2FA, 0, 2.1, -2.85, roomGroup, 0.85);     // parede do fundo
// Papel de parede listrado exato da imagem aplicado nas duas paredes internas
const wpTex = new THREE.TextureLoader().load('wallpaper.jpg');
wpTex.colorSpace = THREE.SRGBColorSpace;
wpTex.wrapS = THREE.RepeatWrapping;
wpTex.wrapT = THREE.RepeatWrapping;
wpTex.repeat.set(1.5, 1);
const wpMat = new THREE.MeshStandardMaterial({ map: wpTex, roughness: 0.88, metalness: 0 });
const wpLeft = new THREE.Mesh(new THREE.PlaneGeometry(5.7, 4.2), wpMat);
wpLeft.rotation.y = Math.PI / 2;
wpLeft.position.set(-2.698, 2.1, 0.15);
wpLeft.receiveShadow = true;
const wpBack = new THREE.Mesh(new THREE.PlaneGeometry(5.7, 4.2), wpMat);
wpBack.position.set(0.15, 2.1, -2.698);
wpBack.receiveShadow = true;
roomGroup.add(wpLeft, wpBack);
box(0.45, 0.2, 6.3, C.pearl, -2.9, 4.3, 0);                  // acabamento branco no topo
box(6.15, 0.2, 0.45, C.pearl, 0.0, 4.3, -2.9);

// ----- Mesa em L (ala A na parede esquerda, ala B na parede do fundo) -----
box(1.10, 0.1, 3.62, C.pearl, -2.15, 1.3, -0.89, roomGroup, 0.5);
box(2.25, 0.1, 0.95, C.pearl, -0.625, 1.3, -2.225, roomGroup, 0.5);
box(0.1, 1.25, 0.1, C.pearl, -1.68, 0.625, 0.83);      // perna ala A
box(0.1, 1.25, 0.8, C.pearl, 0.42, 0.625, -2.2);      // painel ala B
box(0.7, 0.015, 1.7, C.pink, -2.05, 1.3585, -1.4, roomGroup, 0.9).castShadow = false; // mousepad rosa

// ----- Cadeira gamer branca e rosa (fiel ao design kawaii com almofada de cachorrinho) -----
const chair = new THREE.Group();
const CH_WHITE = 0xFFFFFF;
const CH_PINK = 0xF9A8C9;
const CH_PINK_SOFT = 0xFFD6E7;

function rb(w, h, d, r, color, x, y, z, rot) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), createMat(color, 0.55, 0.04));
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = true;
  m.receiveShadow = true;
  chair.add(m);
  return m;
}
function blob(sx, sy, sz, color, x, y, z, rot) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 14), createMat(color, 0.65, 0.02));
  m.scale.set(sx, sy, sz);
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = true;
  chair.add(m);
  return m;
}

// 1) Base 5 pontas branca + pistão rosa + rodinhas rosa apoiadas sobre o tapete (sem afundar nem flutuar)
const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 16), createMat(0x3A3D45, 0.35, 0.6));
stem.position.y = 0.61;
chair.add(stem);
const pistonPink = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.24, 18), createMat(CH_PINK, 0.4, 0.15));
pistonPink.position.y = 0.41;
pistonPink.castShadow = true;
chair.add(pistonPink);
const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.115, 0.09, 18), createMat(CH_WHITE, 0.45, 0.05));
hub.position.y = 0.27;
hub.castShadow = true;
chair.add(hub);
const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.06, 14), createMat(CH_PINK, 0.45, 0.1));
centerCap.position.y = 0.21; // encaixado direto abaixo do hub, sem espaço vazio
chair.add(centerCap);

for (let i = 0; i < 5; i++) {
  const ang = (i * Math.PI * 2) / 5;
  const legGrp = new THREE.Group();
  legGrp.rotation.y = ang;
  // Perna ligando o hub (x=0.06, y=0.26) até o encaixe da rodinha (x=0.43, y=0.16)
  const leg = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.055, 0.068, 3, 0.02), createMat(CH_WHITE, 0.45, 0.05));
  leg.position.set(0.24, 0.215, 0);
  leg.rotation.z = -0.26;
  leg.castShadow = true;
  legGrp.add(leg);
  // Pino vertical ligando a ponta da perna ao eixo da rodinha
  const wheelPin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.095, 10), createMat(CH_PINK, 0.4, 0.1));
  wheelPin.position.set(0.42, 0.115, 0);
  legGrp.add(wheelPin);
  // Rodinha dupla rosa com miolo branco (base toca exatamente y = 0)
  const wheelOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.075, 16), createMat(CH_PINK, 0.45, 0.08));
  wheelOuter.rotation.x = Math.PI / 2;
  wheelOuter.position.set(0.42, 0.062, 0);
  wheelOuter.castShadow = true;
  legGrp.add(wheelOuter);
  const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.082, 14), createMat(CH_WHITE, 0.5, 0.05));
  wheelHub.rotation.x = Math.PI / 2;
  wheelHub.position.set(0.42, 0.062, 0);
  legGrp.add(wheelHub);
  chair.add(legGrp);
}

// 2) Assento branco com abas laterais erguidas e detalhe rosa embaixo
rb(0.76, 0.16, 0.78, 0.07, CH_WHITE, 0, 0.78, 0.02);
rb(0.74, 0.045, 0.76, 0.02, CH_PINK_SOFT, 0, 0.71, 0.02); // friso rosa inferior
rb(0.15, 0.22, 0.74, 0.07, CH_WHITE, -0.37, 0.85, 0.02, [0, 0, 0.24]);
rb(0.15, 0.22, 0.74, 0.07, CH_WHITE, 0.37, 0.85, 0.02, [0, 0, -0.24]);

// 3) Encosto estilo bucket seat (silhueta esculpida com ombros largos e topo arredondado)
const backShape = new THREE.Shape();
backShape.moveTo(-0.34, 0);
backShape.bezierCurveTo(-0.38, 0.25, -0.35, 0.55, -0.44, 0.82); // cintura -> ombro esquerdo
backShape.bezierCurveTo(-0.48, 0.96, -0.38, 1.06, -0.24, 1.12);
backShape.bezierCurveTo(-0.18, 1.32, 0.18, 1.32, 0.24, 1.12);   // topo arredondado (headrest)
backShape.bezierCurveTo(0.38, 1.06, 0.48, 0.96, 0.44, 0.82);    // ombro direito
backShape.bezierCurveTo(0.35, 0.55, 0.38, 0.25, 0.34, 0);
backShape.closePath();

const backGeo = new THREE.ExtrudeGeometry(backShape, {
  depth: 0.13, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.04, bevelSegments: 4
});
backGeo.translate(0, 0, -0.065);
const backMesh = new THREE.Mesh(backGeo, createMat(CH_WHITE, 0.55, 0.03));
backMesh.position.set(0, 0.86, 0.36);
backMesh.rotation.x = 0.12;
backMesh.castShadow = true;
backMesh.receiveShadow = true;
chair.add(backMesh);

// Abas laterais brancas no encosto (dão o volume de cadeira gamer)
rb(0.14, 0.72, 0.18, 0.065, CH_WHITE, -0.33, 1.32, 0.33, [0.12, 0.22, 0.08]);
rb(0.14, 0.72, 0.18, 0.065, CH_WHITE, 0.33, 1.32, 0.33, [0.12, -0.22, -0.08]);
// Detalhe rosa suave nas costas / laterais inferiores do encosto
rb(0.62, 0.12, 0.14, 0.04, CH_PINK_SOFT, 0, 0.86, 0.38, [0.12, 0, 0]);

// 4) Almofada lombar branca lisa com laterais rosa
const lumbarGrp = new THREE.Group();
const lumbarBody = new THREE.Mesh(new RoundedBoxGeometry(0.54, 0.25, 0.16, 4, 0.075), createMat(CH_WHITE, 0.75, 0));
lumbarBody.castShadow = true;
lumbarGrp.add(lumbarBody);
// Laterais rosa da almofada lombar
[-0.255, 0.255].forEach((sx) => {
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.06, 16), createMat(CH_PINK, 0.75, 0));
  cap.rotation.z = Math.PI / 2;
  cap.position.x = sx;
  lumbarGrp.add(cap);
});
lumbarGrp.position.set(0, 1.04, 0.23);
lumbarGrp.rotation.x = 0.08;
chair.add(lumbarGrp);

// 5) Almofada de cabeça estilo cachorrinho (rostinho bordado na própria almofada + orelhinhas caídas)
const puppyTex = canvasTex(512, 256, (g, w, h) => {
  g.clearRect(0, 0, w, h); // fundo transparente: o desenho fica direto na almofada
  // Olhinhos marrons ovais
  g.fillStyle = '#5C3A28';
  g.beginPath(); g.ellipse(186, 118, 18, 30, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(326, 118, 18, 30, 0, 0, Math.PI * 2); g.fill();
  // Bochechas rosa pastel
  g.fillStyle = '#F7B2CC';
  g.beginPath(); g.ellipse(132, 152, 24, 12, 0, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(380, 152, 24, 12, 0, 0, Math.PI * 2); g.fill();
  // Boquinha ":3"
  g.strokeStyle = '#5C3A28'; g.lineWidth = 8; g.lineCap = 'round';
  g.beginPath(); g.arc(244, 146, 12, 0, Math.PI); g.stroke();
  g.beginPath(); g.arc(268, 146, 12, 0, Math.PI); g.stroke();
});
const headPillow = new THREE.Group();
const hpBody = new THREE.Mesh(new RoundedBoxGeometry(0.52, 0.25, 0.14, 4, 0.07), createMat(CH_WHITE, 0.75, 0));
hpBody.castShadow = true;
headPillow.add(hpBody);
const hpFace = new THREE.Mesh(
  new THREE.PlaneGeometry(0.36, 0.11),
  new THREE.MeshStandardMaterial({
    map: puppyTex, transparent: true, alphaTest: 0.05, roughness: 0.85,
    polygonOffset: true, polygonOffsetFactor: -1
  })
);
hpFace.position.set(0, 0, -0.0705);
hpFace.rotation.y = Math.PI;
headPillow.add(hpFace);
// Orelhinhas brancas caídas para os lados
const earL = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), createMat(CH_WHITE, 0.75, 0));
earL.scale.set(0.18, 0.085, 0.065);
earL.position.set(-0.33, -0.04, 0.02);
earL.rotation.z = 0.55;
earL.castShadow = true;
const earR = earL.clone();
earR.position.x = 0.33;
earR.rotation.z = -0.55;
headPillow.add(earL, earR);
headPillow.position.set(0, 1.9, 0.37);
headPillow.rotation.x = 0.1;
chair.add(headPillow);

// 6) Braços articulados: hastes rosa pastel + apoio superior acolchoado branco
[-1, 1].forEach((side) => {
  const x = side * 0.48;
  // Haste lateral rosa ligada ao assento
  rb(0.065, 0.38, 0.09, 0.025, CH_PINK, x, 1.0, 0.05, [0.12, 0, side * -0.08]);
  // Braço curvo de conexão traseira (rosa)
  rb(0.06, 0.08, 0.26, 0.025, CH_PINK, x * 0.94, 1.18, 0.22, [-0.15, 0, 0]);
  // Almofada superior do apoio de braço (branca fofinha)
  rb(0.14, 0.085, 0.48, 0.04, CH_WHITE, x, 1.24, 0.02, [0.06, 0, 0]);
});

chair.position.set(-0.8, 0.14, -0.8);
chair.rotation.y = Math.PI * 0.68;
roomGroup.add(chair);

// ----- Tapete nuvem azul pastel -----
const rug = new THREE.Group();
const cloudMat = new THREE.MeshStandardMaterial({ color: 0xA9D0F5, roughness: 1, metalness: 0 });
const puffGeo = new THREE.SphereGeometry(1, 24, 16);
[
  [0, 0, 1.25, 0.2], [1.0, 0.3, 0.8, 0.17], [-1.0, 0.25, 0.85, 0.17],
  [0.5, -0.95, 0.75, 0.16], [-0.6, -0.95, 0.7, 0.16], [0.4, 1.0, 0.8, 0.17],
  [-0.7, 0.95, 0.72, 0.16], [1.45, -0.5, 0.5, 0.13], [-1.5, -0.4, 0.5, 0.13]
].forEach(([x, z, r, h]) => {
  const m = new THREE.Mesh(puffGeo, cloudMat);
  m.scale.set(r, h, r); m.position.set(x, 0.02, z); m.receiveShadow = true;
  rug.add(m);
});
rug.scale.set(0.65, 0.4, 0.65);
rug.position.set(-0.85, 0.065, -0.85);
roomGroup.add(rug);

// ----- LED Neon de parede: Cinnamoroll com fone e estrelas (clicável para acender/apagar) -----
function makeCinnaNeonTex(isOn) {
  return canvasTex(1024, 768, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.lineCap = 'round';
    g.lineJoin = 'round';

    const glow = (col, blur) => {
      g.shadowColor = isOn ? col : 'transparent';
      g.shadowBlur = isOn ? blur * 0.68 : 0;
    };
    const strokeNeon = (col, glowCol, lw, blur) => {
      g.strokeStyle = col;
      g.lineWidth = lw;
      glow(glowCol, blur);
      g.stroke();
    };
    const drawStar = (cx, cy, rOut, rIn, rot) => {
      g.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? rOut : rIn;
        const a = rot + (i * Math.PI) / 5 - Math.PI / 2;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.closePath();
      if (isOn) {
        g.strokeStyle = '#1EB8FF';
        g.lineWidth = 14;
        glow('#00A6FF', 34);
        g.stroke();
      }
      strokeNeon(isOn ? '#FFFFFF' : '#9CC9E0', '#29B6FF', 7, 14);
    };

    const whiteTube = isOn ? '#FFFFFF' : '#D9DCE4';
    const whiteGlow = '#FFFFFF';
    const pinkTube = isOn ? '#FF45E6' : '#B985B0';
    const pinkGlow = '#FF1FE0';
    const cheekTube = isOn ? '#FFA3CB' : '#C9A5B5';

    // 1) 3 estrelas azul neon ao redor
    drawStar(258, 345, 52, 24, -0.22);
    drawStar(516, 152, 54, 25, 0.14);
    drawStar(762, 515, 52, 24, 0.28);

    // 2) Contorno branco neon do Cinnamoroll
    // Orelha esquerda longa caída
    g.beginPath();
    g.moveTo(395, 368);
    g.bezierCurveTo(320, 395, 225, 455, 226, 530);
    g.bezierCurveTo(228, 590, 315, 608, 378, 520);
    strokeNeon(whiteTube, whiteGlow, 9, 22);

    // Orelha direita comprida esticada
    g.beginPath();
    g.moveTo(660, 340);
    g.bezierCurveTo(735, 305, 865, 290, 886, 355);
    g.bezierCurveTo(902, 408, 820, 445, 695, 435);
    strokeNeon(whiteTube, whiteGlow, 9, 22);

    // Contorno da cabeça
    g.beginPath();
    g.moveTo(395, 360);
    g.bezierCurveTo(425, 285, 620, 285, 655, 355);
    g.moveTo(378, 455);
    g.bezierCurveTo(382, 545, 655, 545, 675, 450);
    strokeNeon(whiteTube, whiteGlow, 9, 22);

    // Olhinhos fechados e boquinha ":3"
    g.beginPath();
    g.moveTo(432, 418); g.lineTo(474, 414);
    g.moveTo(572, 412); g.lineTo(614, 415);
    // Boquinha ":3"
    g.moveTo(498, 424);
    g.bezierCurveTo(500, 442, 522, 442, 524, 426);
    g.bezierCurveTo(526, 442, 548, 442, 550, 424);
    strokeNeon(whiteTube, whiteGlow, 8, 16);

    // Bochechas rosa suaves
    [
      [428, 454], [616, 450]
    ].forEach(([bx, by]) => {
      g.beginPath();
      g.ellipse(bx, by, 26, 13, 0, 0, Math.PI * 2);
      strokeNeon(cheekTube, '#FF7BB8', 7, 16);
    });

    // Corpinho sentado, as 4 patinhas e rabinho enrolado fiéis à imagem
    g.beginPath();
    // Lateral esquerda até o pezinho traseiro esquerdo + barriguinha até a patinha direita
    g.moveTo(448, 520);
    g.lineTo(418, 588);
    g.bezierCurveTo(395, 602, 396, 648, 422, 656);
    g.bezierCurveTo(445, 662, 456, 636, 444, 620); // pezinho traseiro esquerdo
    g.moveTo(436, 654);
    g.bezierCurveTo(485, 668, 545, 672, 596, 666);
    // Lateral direita do corpo
    g.moveTo(646, 512);
    g.lineTo(652, 628);
    // Patinha dianteira esquerda (dobradinha no peito)
    g.moveTo(464, 536);
    g.bezierCurveTo(466, 578, 496, 588, 498, 564);
    g.bezierCurveTo(498, 548, 482, 536, 464, 536);
    // Patinha dianteira direita (levantada perto do queixo)
    g.moveTo(548, 522);
    g.bezierCurveTo(546, 496, 566, 494, 586, 538);
    // Patinha traseira direita (oval fechada)
    g.moveTo(638, 638);
    g.ellipse(616, 638, 22, 34, 0.55, 0, Math.PI * 2);
    // Rabinho enrolado em espiral à direita
    g.moveTo(649, 558);
    g.bezierCurveTo(724, 548, 728, 652, 644, 646);
    g.moveTo(650, 586);
    g.bezierCurveTo(676, 584, 678, 622, 651, 618);
    strokeNeon(whiteTube, whiteGlow, 9, 22);

    // 3) Fone de ouvido neon magenta (arco duplo + conchas laterais)
    g.beginPath();
    g.moveTo(372, 430);
    g.bezierCurveTo(390, 210, 660, 210, 682, 425);
    strokeNeon(pinkTube, pinkGlow, 14, 30);

    g.beginPath();
    g.moveTo(390, 420);
    g.bezierCurveTo(412, 248, 638, 248, 664, 418);
    strokeNeon(isOn ? '#FF9CF2' : pinkTube, pinkGlow, 7, 16);

    // Conchas esquerda e direita do fone
    [
      [366, 442, -0.22],
      [682, 434, 0.18]
    ].forEach(([hx, hy, rot]) => {
      g.beginPath();
      g.ellipse(hx, hy, 28, 54, rot, 0, Math.PI * 2);
      g.fillStyle = isOn ? 'rgba(255, 50, 225, 0.35)' : 'rgba(180, 120, 170, 0.18)';
      g.fill();
      strokeNeon(pinkTube, pinkGlow, 11, 26);

      g.beginPath();
      g.ellipse(hx, hy, 15, 36, rot, 0, Math.PI * 2);
      strokeNeon(isOn ? '#FFBDF6' : pinkTube, pinkGlow, 5, 12);
    });
  });
}

const neonOnTex = makeCinnaNeonTex(true);
const neonOffTex = makeCinnaNeonTex(false);

const cinnaNeonGroup = new THREE.Group();

const neonSignMat = new THREE.MeshBasicMaterial({ map: neonOnTex, transparent: true, side: THREE.DoubleSide });
const neonSignFace = new THREE.Mesh(new THREE.PlaneGeometry(1.84, 1.38), neonSignMat);
neonSignFace.rotation.y = Math.PI / 2;
neonSignFace.position.x = 0.012;
cinnaNeonGroup.add(neonSignFace);

// Luz suave magenta emitida na parede quando o LED está aceso (-30% mais suave para não estourar os traços brancos)
const neonSignLight = new THREE.PointLight(0xFF7BE8, 1.3, 2.2);
neonSignLight.position.set(0.32, 0, 0);
cinnaNeonGroup.add(neonSignLight);

cinnaNeonGroup.position.set(-2.68, 2.55, 1.65);

let neonSignOn = true;
function toggleCinnaNeon() {
  neonSignOn = !neonSignOn;
  neonSignMat.map = neonSignOn ? neonOnTex : neonOffTex;
  neonSignMat.needsUpdate = true;
  gsap.to(neonSignLight, { intensity: neonSignOn ? 1.3 : 0, duration: 0.35 });
  cinnaNeonGroup.userData.label = neonSignOn ? 'LED Cinnamoroll (Clique p/ apagar)' : 'LED Cinnamoroll (Clique p/ acender)';
}

// ----- Janela (parede do fundo, direita) -----
box(1.6, 1.7, 0.08, C.pearl, 1.7, 2.7, -2.68, roomGroup, 0.5);
const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.45), new THREE.MeshBasicMaterial({ color: 0xCBE4F9 }));
glass.position.set(1.7, 2.7, -2.63); roomGroup.add(glass);
box(0.06, 1.45, 0.06, C.pearl, 1.7, 2.7, -2.6);
box(1.35, 0.06, 0.06, C.pearl, 1.7, 2.7, -2.6);
box(1.9, 0.08, 0.3, C.pearl, 1.7, 1.85, -2.55);                         // parapeito
makePlant(1.3, 1.89, -2.55, 0.7, C.pinkSoft);
makePlant(2.15, 1.89, -2.55, 0.3, C.pink);
const windowLight = new THREE.PointLight(0xFFF1D6, 1.5, 5);
windowLight.position.set(1.7, 2.7, -1.9);
scene.add(windowLight);

// ----- Pisca-pisca amarelo (clicável para acender/apagar iluminação quente) -----
const fairyGroup = new THREE.Group();
const fairyBulbs = [];
const wireMat = createMat(0xFFFDF9, 0.65, 0.05);
const socketMat = createMat(0xF2EFEA, 0.6, 0.08);
const bulbGeo = new THREE.SphereGeometry(0.085, 14, 12);
const socketGeo = new THREE.CylinderGeometry(0.025, 0.032, 0.045, 8);

// 4 arcos suaves à frente das paredes e da moldura da janela (sem atravessar a janela)
const swags = [
  [new THREE.Vector3(-2.55, 3.85, 2.75), new THREE.Vector3(-2.55, 3.38, 1.4), new THREE.Vector3(-2.55, 3.92, 0.05)],
  [new THREE.Vector3(-2.55, 3.92, 0.05), new THREE.Vector3(-2.55, 3.42, -1.3), new THREE.Vector3(-2.55, 4.02, -2.50)],
  [new THREE.Vector3(-2.55, 4.02, -2.50), new THREE.Vector3(-1.3, 3.42, -2.50), new THREE.Vector3(0.05, 3.92, -2.50)],
  [new THREE.Vector3(0.05, 3.92, -2.50), new THREE.Vector3(1.4, 3.38, -2.50), new THREE.Vector3(2.75, 3.85, -2.50)]
];

swags.forEach((pts) => {
  const curve = new THREE.QuadraticBezierCurve3(pts[0], pts[1], pts[2]);
  const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.014, 6, false), wireMat);
  fairyGroup.add(wire);
  for (let i = 1; i <= 5; i++) {
    const p = curve.getPoint(i / 6);
    const sock = new THREE.Mesh(socketGeo, socketMat);
    sock.position.set(p.x, p.y - 0.025, p.z);
    fairyGroup.add(sock);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xFFF2B2, emissive: 0xFFAE2B, emissiveIntensity: 1.9, roughness: 0.25, metalness: 0
    });
    const bulb = new THREE.Mesh(bulbGeo, mat);
    bulb.position.set(p.x, p.y - 0.095, p.z);
    bulb.userData.phase = Math.random() * Math.PI * 2;
    fairyGroup.add(bulb);
    fairyBulbs.push(bulb);
  }
});

// Luzes quentes residenciais emanando do pisca-pisca
const warmLightL = new THREE.PointLight(0xFFBA52, 0, 12);
warmLightL.position.set(-1.6, 3.4, 0.2);
const warmLightR = new THREE.PointLight(0xFFBA52, 0, 12);
warmLightR.position.set(0.4, 3.4, -1.6);
scene.add(warmLightL, warmLightR);

let fairyLightsOn = false;
function applyFairyLights(on, instant = false) {
  fairyLightsOn = on;
  const dur = instant ? 0 : 0.65;
  fairyGroup.userData.label = on ? 'Pisca-Pisca (Clique p/ apagar)' : 'Pisca-Pisca (Clique p/ acender)';

  fairyBulbs.forEach((b) => {
    gsap.to(b.material, { emissiveIntensity: on ? 1.9 : 0, duration: dur });
    gsap.to(b.material.color, on ? { r: 1, g: 0.95, b: 0.7, duration: dur } : { r: 0.88, g: 0.86, b: 0.82, duration: dur });
  });

  // Ao acender: iluminação amarela residencial aconchegante; ao apagar: volta à luz branca bem suave
  gsap.to([warmLightL, warmLightR], { intensity: on ? 16 : 0, duration: dur });
  gsap.to(ambientLight, { intensity: on ? 0.78 : 0.85, duration: dur });
  gsap.to(ambientLight.color, on ? { r: 1, g: 0.88, b: 0.68, duration: dur } : { r: 1, g: 0.96, b: 0.98, duration: dur });
  gsap.to(dirLight, { intensity: on ? 0.88 : 1.05, duration: dur });
  gsap.to(dirLight.color, on ? { r: 1, g: 0.8, b: 0.5, duration: dur } : { r: 1, g: 0.9, b: 0.95, duration: dur });
  gsap.to(blueRimLight, { intensity: on ? 0.4 : 0.8, duration: dur });
}

// ----- Parede esquerda: prateleira flutuante de madeira (Contato & Links) -----
const wallShelfGroup = new THREE.Group();
const wsWoodMat = createMat(0xDEC3A6, 0.75, 0.02);
const wsVaseMat = createMat(0xF6C6D8, 0.55, 0.04);
const wsLeafMat = createMat(0x638236, 0.75, 0.02);
const wsLeafLightMat = createMat(0x7B9C47, 0.75, 0.02);
const wsPotMat = createMat(0xC6794B, 0.8, 0.02);
const wsBearMat = new THREE.MeshStandardMaterial({
  color: 0xFFE8F0, emissive: 0xFFC0D4, emissiveIntensity: 0.65, roughness: 0.45, metalness: 0
});

// Prateleira flutuante de madeira clara
const wsBoard = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.065, 1.48, 3, 0.012), wsWoodMat);
wsBoard.receiveShadow = true; wsBoard.castShadow = true;
wallShelfGroup.add(wsBoard);

// 2) Luminária ursinho rosa brilhante no centro (z = 0)
const bearGrp = new THREE.Group();
bearGrp.position.set(0.02, 0.145, 0.0);
const bearHead = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 16), wsBearMat);
bearHead.scale.set(0.11, 0.115, 0.145);
const bearEarL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 12), wsBearMat);
bearEarL.position.set(0, 0.095, -0.095);
const bearEarR = bearEarL.clone();
bearEarR.position.z = 0.095;
// Olhinhos marrons + bochechas rosa (virados para +x)
const bearEyeMat = createMat(0x4A3128, 0.4, 0);
const bearCheekMat = createMat(0xEA84AB, 0.5, 0);
[-0.048, 0.048].forEach((ez) => {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 10, 8), bearEyeMat);
  eye.position.set(0.103, 0.002, ez);
  const cheek = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), bearCheekMat);
  cheek.scale.set(0.008, 0.018, 0.024);
  cheek.position.set(0.098, -0.022, ez * 1.4);
  bearGrp.add(eye, cheek);
});
bearGrp.add(bearHead, bearEarL, bearEarR);
wallShelfGroup.add(bearGrp);

// 3) Vaso terracota à direita (z = +0.44) com planta pendente cheia de folhinhas
const ivyGrp = new THREE.Group();
ivyGrp.position.set(0.02, 0.032, 0.44);
const ivyPot = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.068, 0.15, 16), wsPotMat);
ivyPot.position.y = 0.075;
ivyGrp.add(ivyPot);
const leafShapeGeo = new THREE.SphereGeometry(1, 8, 6);
// Copa de folhas no topo do vaso
for (let i = 0; i < 16; i++) {
  const a = (i / 16) * Math.PI * 2;
  const r = 0.03 + (i % 3) * 0.035;
  const lf = new THREE.Mesh(leafShapeGeo, i % 2 ? wsLeafMat : wsLeafLightMat);
  lf.scale.set(0.038, 0.012, 0.024);
  lf.position.set(Math.cos(a) * r, 0.16 + (i % 3) * 0.025, Math.sin(a) * r);
  lf.rotation.set(Math.sin(a) * 0.6, a, Math.cos(a) * 0.6);
  ivyGrp.add(lf);
}
// 4 ramos pendentes saindo por cima e caindo na frente da prateleira (sem atravessar a madeira)
const vineStemMat = createMat(0x4F6B2B, 0.8, 0);
[
  { dz: -0.07, len: 0.44 },
  { dz: -0.01, len: 0.56 },
  { dz: 0.05, len: 0.48 },
  { dz: 0.10, len: 0.34 }
].forEach((v, vi) => {
  // Curva sai do topo do vaso (x=0.06), passa por cima da borda (x=0.185) e cai livre na frente
  const vCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.05, 0.15, v.dz * 0.6),
    new THREE.Vector3(0.14, 0.12, v.dz * 0.85),
    new THREE.Vector3(0.185, 0.02, v.dz),
    new THREE.Vector3(0.195, -v.len * 0.45, v.dz + (vi % 2 ? 0.02 : -0.02)),
    new THREE.Vector3(0.185, -v.len, v.dz + (vi % 2 ? -0.01 : 0.02))
  ]);
  const vStem = new THREE.Mesh(new THREE.TubeGeometry(vCurve, 14, 0.005, 5, false), vineStemMat);
  ivyGrp.add(vStem);
  const steps = Math.floor(v.len / 0.055) + 2;
  for (let s = 1; s <= steps; s++) {
    const p = vCurve.getPoint(s / steps);
    const lf = new THREE.Mesh(leafShapeGeo, (s + vi) % 2 ? wsLeafMat : wsLeafLightMat);
    lf.scale.set(0.011, 0.035, 0.023);
    lf.position.set(p.x + 0.008, p.y, p.z + (s % 2 ? 0.016 : -0.016));
    lf.rotation.set(0.35 * (s % 2 ? 1 : -1), 0.4 * (s % 2 ? 1 : -1), 0.2);
    ivyGrp.add(lf);
  }
});
wallShelfGroup.add(ivyGrp);

wallShelfGroup.position.set(-2.54, 2.95, -1.55);

// ==========================================
// 5. OBJETOS INTERATIVOS
// ==========================================
const interactables = [];
function registerInteractive(group, key, label, focusOffset, focusLift = 0) {
  group.userData = { key, label, focusOffset, focusLift };
  group.traverse((child) => {
    if (child.isMesh) { child.castShadow = true; child.userData.key = key; }
  });
  interactables.push(group);
  roomGroup.add(group);
}

// Monitor principal (Projetos) — virado para +x
function makeScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 576;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#CBE4F9'); bg.addColorStop(0.5, '#E4D9FF'); bg.addColorStop(1, '#FFB7D5');
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 576);
  // janela centralizada
  g.fillStyle = '#FFFDF9'; g.strokeStyle = '#23272F'; g.lineWidth = 4;
  g.fillRect(282, 130, 460, 260); g.strokeRect(282, 130, 460, 260);
  const bar = g.createLinearGradient(282, 0, 742, 0);
  bar.addColorStop(0, '#FFB7D5'); bar.addColorStop(1, '#CBE4F9');
  g.fillStyle = bar; g.fillRect(282, 130, 460, 44); g.strokeRect(282, 130, 460, 44);
  g.fillStyle = '#23272F'; g.textAlign = 'left'; g.font = 'bold 22px monospace';
  g.fillText('BENJAMIN.EXE ✦', 298, 160);
  g.font = 'bold 34px monospace'; g.fillText('Hello, world!', 312, 240);
  g.font = '22px monospace'; g.fillStyle = '#5B84B1';
  g.fillText('Front-End & Creative Dev', 312, 285);
  g.fillText('> clique para ver projetos_', 312, 330);
  // barra de tarefas
  g.fillStyle = '#D8DEE9'; g.fillRect(0, 526, 1024, 50);
  g.fillStyle = '#5B84B1'; g.fillRect(8, 532, 130, 38);
  g.fillStyle = '#fff'; g.font = 'bold 22px monospace'; g.fillText('✦ start', 24, 559);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  // Relógio em tempo real no fuso de Brasília (America/Sao_Paulo)
  const brFmt = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', hour12: false
  });
  let lastClock = '';
  function updateClock() {
    const nowStr = brFmt.format(new Date());
    if (nowStr === lastClock) return;
    lastClock = nowStr;
    g.fillStyle = '#D8DEE9'; g.fillRect(880, 526, 144, 50);
    g.fillStyle = '#23272F'; g.font = 'bold 22px monospace'; g.textAlign = 'right';
    g.fillText(nowStr, 1010, 559);
    tex.needsUpdate = true;
  }
  updateClock();
  setInterval(updateClock, 1000);
  return tex;
}



const pcGroup = new THREE.Group();
const monitorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.1, 0.1), createMat(C.pearl, 0.4, 0.1));
monitorFrame.position.y = 0.85;
const screenFace = new THREE.Mesh(
  new THREE.PlaneGeometry(1.58, 0.96),
  new THREE.MeshBasicMaterial({ map: makeScreenTexture() })
);
screenFace.position.set(0, 0.85, 0.055);
const monitorStand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 0.12), createMat(C.silver, 0.3, 0.6));
monitorStand.position.set(0, 0.2, 0);
const monitorBase = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.4), createMat(C.silver, 0.3, 0.6));
monitorBase.position.set(0, 0.02, 0.05);
// Teclado mecânico 75% ABNT2 Brasil lilás (16.0u exatos, Enter em L único, sem teclas repetidas)
const kbGrp = new THREE.Group();
const kbCaseMat = createMat(0x9A7CE0, 0.42, 0.06);
const kbPlateMat = new THREE.MeshBasicMaterial({ color: 0xF5B5FF }); // brilho RGB entre as teclas
const kSideMat = {
  W: createMat(0xFFFFFF, 0.45, 0.02),
  B: createMat(0xB4C0FA, 0.48, 0.02),
  L: createMat(0xC9B1FA, 0.48, 0.02),
  P: createMat(0xFFC2DC, 0.48, 0.02)
};
const kBgHex = { W: '#FFFFFF', B: '#B4C0FA', L: '#C9B1FA', P: '#FFC2DC' };

const kbCase = new THREE.Mesh(new RoundedBoxGeometry(1.00, 0.055, 0.39, 3, 0.018), kbCaseMat);
kbCase.position.y = 0.028;
kbCase.castShadow = true; kbCase.receiveShadow = true;
const kbPlate = new THREE.Mesh(new THREE.BoxGeometry(0.93, 0.01, 0.33), kbPlateMat);
kbPlate.position.y = 0.053;
kbGrp.add(kbCase, kbPlate);

const unit = 0.057; // 16.0 * 0.057 = 0.912 (cabe certinho dentro de 0.93)
const keyGeo = new THREE.BoxGeometry(1, 0.028, 0.044);
function makeKeyTopMat(label, type, u) {
  if (!label) return kSideMat[type];
  const cw = u >= 2 ? 256 : 128;
  const tex = canvasTex(cw, 96, (g, w, h) => {
    g.fillStyle = kBgHex[type]; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 5;
    g.strokeRect(4, 4, w - 8, h - 8);
    g.fillStyle = '#3B3054';
    const isSmall = label.length > 2;
    g.font = `bold ${isSmall ? (u >= 1.5 ? 28 : 22) : 44}px monospace`;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(label, w / 2, h / 2 + 2);
  });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, metalness: 0.02 });
}

function addKeyRow(z, specs) {
  const totalU = 16.0;
  let cur = -(totalU * unit) / 2;
  specs.forEach(([u, type, label]) => {
    if (type !== '_') {
      const w = u * unit - 0.007;
      const sMat = kSideMat[type];
      const tMat = makeKeyTopMat(label, type, u);
      const km = new THREE.Mesh(keyGeo, [sMat, sMat, tMat, sMat, sMat, sMat]);
      km.scale.x = w;
      km.position.set(cur + (u * unit) / 2, 0.068, z);
      km.castShadow = true;
      kbGrp.add(km);
    }
    cur += u * unit;
  });
}

// 6 fileiras padrão ABNT2 brasileiro (16.0u em todas)
addKeyRow(-0.130, [[1, 'L', 'ESC'], [1, 'W', 'F1'], [1, 'W', 'F2'], [1, 'W', 'F3'], [1, 'W', 'F4'], [1, 'B', 'F5'], [1, 'B', 'F6'], [1, 'B', 'F7'], [1, 'B', 'F8'], [1, 'W', 'F9'], [1, 'W', 'F10'], [1, 'W', 'F11'], [1, 'W', 'F12'], [1, 'B', 'PRT'], [1, 'B', 'INS'], [1, 'L', 'DEL']]);
addKeyRow(-0.078, [[1, 'W', "'"], [1, 'W', '1'], [1, 'W', '2'], [1, 'W', '3'], [1, 'W', '4'], [1, 'W', '5'], [1, 'W', '6'], [1, 'W', '7'], [1, 'W', '8'], [1, 'W', '9'], [1, 'W', '0'], [1, 'W', '-'], [1, 'W', '='], [2, 'B', '⌫'], [1, 'B', 'HOME']]);
addKeyRow(-0.026, [[1.5, 'B', 'TAB'], [1, 'W', 'Q'], [1, 'W', 'W'], [1, 'W', 'E'], [1, 'W', 'R'], [1, 'W', 'T'], [1, 'W', 'Y'], [1, 'W', 'U'], [1, 'W', 'I'], [1, 'W', 'O'], [1, 'W', 'P'], [1, 'W', '´'], [1, 'W', '['], [1.5, '_', ''], [1, 'B', 'PGUP']]);
addKeyRow( 0.026, [[1.75, 'B', 'CAPS'], [1, 'W', 'A'], [1, 'W', 'S'], [1, 'W', 'D'], [1, 'W', 'F'], [1, 'W', 'G'], [1, 'W', 'H'], [1, 'W', 'J'], [1, 'W', 'K'], [1, 'W', 'L'], [1, 'W', 'Ç'], [1, 'W', '~'], [1, 'W', ']'], [1.25, '_', ''], [1, 'B', 'PGDN']]);
addKeyRow( 0.078, [[1, 'B', '⇧'], [1, 'W', '\\'], [1, 'W', 'Z'], [1, 'W', 'X'], [1, 'W', 'C'], [1, 'W', 'V'], [1, 'W', 'B'], [1, 'W', 'N'], [1, 'W', 'M'], [1, 'W', ','], [1, 'W', '.'], [1, 'W', ';'], [1, 'W', '/'], [1, 'L', '⇧'], [1, 'W', '↑'], [1, 'B', 'END']]);
addKeyRow( 0.130, [[1.25, 'L', 'CTRL'], [1.25, 'B', 'WIN'], [1.25, 'B', 'ALT'], [6.25, 'P', ''], [1, 'B', 'ALTGR'], [1, 'B', 'FN'], [1, 'B', 'CTRL'], [1, 'W', '←'], [1, 'W', '↓'], [1, 'W', '→']]);

// Tecla ENTER ABNT2 em formato "L" invertido (peça única cobrindo as fileiras QWERTY e ASDF)
const kbLeft = -(16.0 * unit) / 2;
const eX0 = kbLeft + 13.5 * unit + 0.0035;
const eX1 = kbLeft + 13.75 * unit + 0.0035;
const eX2 = kbLeft + 15.0 * unit - 0.0035;
const eZ0 = -0.026 - 0.022;
const eZ1 = -0.026 + 0.022;
const eZ2 = 0.026 - 0.022;
const eZ3 = 0.026 + 0.022;
const enterShape = new THREE.Shape();
enterShape.moveTo(eX0, -eZ0);
enterShape.lineTo(eX2, -eZ0);
enterShape.lineTo(eX2, -eZ3);
enterShape.lineTo(eX1, -eZ3);
enterShape.lineTo(eX1, -eZ1);
enterShape.lineTo(eX0, -eZ1);
enterShape.closePath();
const enterGeo = new THREE.ExtrudeGeometry(enterShape, { depth: 0.028, bevelEnabled: false });
enterGeo.rotateX(-Math.PI / 2);
const enterMesh = new THREE.Mesh(enterGeo, kSideMat.P);
enterMesh.position.y = 0.054;
enterMesh.castShadow = true;
kbGrp.add(enterMesh);
const enterLabel = new THREE.Mesh(
  new THREE.PlaneGeometry(1.4 * unit, 0.036),
  makeKeyTopMat('ENTER', 'P', 1.5)
);
enterLabel.rotation.x = -Math.PI / 2;
enterLabel.position.set((eX0 + eX2) / 2, 0.0825, -0.026);
kbGrp.add(enterLabel);

kbGrp.position.set(-0.02, 0.012, 0.5);
kbGrp.rotation.x = 0.06;
// Mouse gamer lilás com scroll roxo, botão lateral e linha RGB
const mouseGrp = new THREE.Group();
const mSideMat = createMat(0xA686DF, 0.42, 0.08);
const mTopMat = createMat(0xEDE4FC, 0.35, 0.05);
const mWheelMat = createMat(0x7C4EE8, 0.4, 0.1);
const mSideBtnMat = createMat(0xE07AF5, 0.35, 0.08);
const mRgbMat = new THREE.MeshBasicMaterial({ color: 0xC8F4FF });
const mRgbPinkMat = new THREE.MeshBasicMaterial({ color: 0xF59BFF });

// Base/laterais lilás arredondadas
const mBase = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), mSideMat);
mBase.scale.set(0.068, 0.036, 0.11);
mBase.position.y = 0.018;
// Tampa superior lavanda clara
const mTop = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), mTopMat);
mTop.scale.set(0.058, 0.034, 0.105);
mTop.position.y = 0.025;
// Fenda central + rodinha (scroll) roxa + botão DPI
const mChannel = new THREE.Mesh(new RoundedBoxGeometry(0.02, 0.012, 0.075, 2, 0.004), createMat(0x9A7AD6, 0.5));
mChannel.position.set(0, 0.052, -0.042);
const mWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.012, 16), mWheelMat);
mWheel.rotation.z = Math.PI / 2;
mWheel.position.set(0, 0.055, -0.055);
const mDpi = new THREE.Mesh(new RoundedBoxGeometry(0.015, 0.01, 0.024, 2, 0.004), createMat(0xC9B2F7, 0.4));
mDpi.position.set(0, 0.056, -0.022);
// Linha luminosa RGB (azul claro + rosa) no dorso do mouse
const mLineTop = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.005, 0.035), mRgbMat);
mLineTop.position.set(0, 0.057, 0.02);
mLineTop.rotation.x = 0.14;
const mLineBack = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.005, 0.038), mRgbPinkMat);
mLineBack.position.set(0, 0.048, 0.056);
mLineBack.rotation.x = 0.34;
// Botão lateral rosa-roxo
const mThumbBtn = new THREE.Mesh(new RoundedBoxGeometry(0.012, 0.014, 0.045, 2, 0.004), mSideBtnMat);
mThumbBtn.position.set(-0.064, 0.03, -0.018);

mouseGrp.add(mBase, mTop, mChannel, mWheel, mDpi, mLineTop, mLineBack, mThumbBtn);
mouseGrp.position.set(0.64, 0.018, 0.54);
mouseGrp.rotation.y = -0.1;

// Teclado e mouse ficam fixos na mesa (fora do grupo clicável do monitor)
const peripheralsGrp = new THREE.Group();
peripheralsGrp.add(kbGrp, mouseGrp);
peripheralsGrp.position.set(-2.55, 1.35, -1.4);
peripheralsGrp.rotation.y = Math.PI / 2;
roomGroup.add(peripheralsGrp);

pcGroup.add(monitorFrame, screenFace, monitorStand, monitorBase);
pcGroup.position.set(-2.55, 1.35, -1.4);
pcGroup.rotation.y = Math.PI / 2;
registerInteractive(pcGroup, 'projetos', 'Projetos & Apps', new THREE.Vector3(3.2, 1.2, 0.6), 0.8);

// Monitor esquerdo paisagem (mesmas medidas do monitor direito: 1.7 x 1.1, tela 1.58 x 0.96, rodando playlist YouTube)
const pm = new THREE.Group();
const pmFrame = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.1, 0.1), createMat(C.pearl, 0.4, 0.1));
pmFrame.position.y = 0.85;
const pmScreen = new THREE.Mesh(new THREE.PlaneGeometry(1.58, 0.96), new THREE.MeshBasicMaterial({ color: 0x161822 }));
pmScreen.position.set(0, 0.85, 0.055);
const pmStand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.3, 0.12), createMat(C.silver, 0.3, 0.6));
pmStand.position.set(0, 0.2, 0);
const pmBase = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.04, 0.4), createMat(C.silver, 0.3, 0.6));
pmBase.position.set(0, 0.02, 0.05);
pm.add(pmFrame, pmScreen, pmStand, pmBase);
pm.position.set(-2.34, 1.35, 0.25);
pm.rotation.y = Math.PI / 2 + 0.35; // ângulo dual-monitor suave voltado para a cadeira
roomGroup.add(pm);

// Iframe real do YouTube em paisagem (790x480px * 0.002 = 1.58x0.96, exato na tela)
const ytWrap = document.createElement('div');
ytWrap.style.position = 'relative';
ytWrap.style.width = '790px';
ytWrap.style.height = '480px';
ytWrap.style.background = '#161822';
ytWrap.style.borderRadius = '6px';
ytWrap.style.overflow = 'hidden';
ytWrap.style.pointerEvents = 'auto';
const ytIframe = document.createElement('iframe');
ytIframe.src = 'https://www.youtube.com/embed/videoseries?list=RDEMaozqHNyrpCBJawVzD16-2A&autoplay=1&mute=1&playsinline=1&rel=0';
ytIframe.style.position = 'absolute';
ytIframe.style.top = '0';
ytIframe.style.left = '50%';
ytIframe.style.transform = 'translateX(-50%)';
ytIframe.style.width = '854px';   // 16:9 exato na altura 480px -> preenche 100% sem faixas pretas
ytIframe.style.height = '480px';
ytIframe.style.border = 'none';
ytIframe.allow = 'autoplay; encrypted-media; picture-in-picture';
ytIframe.allowFullscreen = true;
ytWrap.appendChild(ytIframe);

const ytCssObj = new CSS3DObject(ytWrap);
pm.updateMatrixWorld(true);
pmScreen.getWorldPosition(ytCssObj.position);
pmScreen.getWorldQuaternion(ytCssObj.quaternion);
ytCssObj.scale.setScalar(0.002);
cssScene.add(ytCssObj);

// Gabinete Gamer Aquário Branco Real (vidro panorâmico sem coluna + hardware branco + fans RGB girando)
const tower = new THREE.Group();
const pcFans = [];
const pcRgbMats = [];
function makeRgbMat(hex, phase = 0) {
  const m = new THREE.MeshBasicMaterial({ color: hex });
  m.userData = { phase };
  pcRgbMats.push(m);
  return m;
}
const pcCaseMat = createMat(0xF5F4F8, 0.42, 0.05);
const pcWhitePart = createMat(0xFFFFFF, 0.35, 0.06);
const pcMetalMat = createMat(0xDCDCE6, 0.4, 0.25);
const pcCavityMat = createMat(0x2B2F3C, 0.9, 0.05); // cavidade escura atrás das hélices para dar profundidade real
const pcGlassMat = new THREE.MeshStandardMaterial({
  color: 0xE8F6FF, transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.12, depthWrite: false
});

const cw = 0.68, ch = 0.58, cd = 0.42, ct = 0.036;
const y0 = 0.028;

function tBox(w, h, d, mat, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  tower.add(m);
  return m;
}

// 4 pezinhos brancos emborrachados
[[-0.27, -0.15], [0.27, -0.15], [-0.27, 0.15], [0.27, 0.15]].forEach(([fx, fz]) => {
  tBox(0.08, 0.028, 0.07, pcMetalMat, fx, 0.014, fz);
});

// Estrutura externa branca (estilo aquário sem pilar na quina frontal +x/+z)
tBox(cw, ct, cd, pcCaseMat, 0, y0 + ct / 2, 0);                        // base
tBox(cw, ct, cd, pcCaseMat, 0, y0 + ch - ct / 2, 0);                   // teto
tBox(cw, ch, ct, pcCaseMat, 0, y0 + ch / 2, -cd / 2 + ct / 2);         // parede traseira da placa-mãe (-z)
tBox(ct, ch, cd, pcCaseMat, -cw / 2 + ct / 2, y0 + ch / 2, 0);         // painel traseiro de saídas (-x)
tBox(ct * 0.7, ch, ct * 0.7, pcCaseMat, cw / 2 - ct * 0.35, y0 + ch / 2, -cd / 2 + ct * 0.35); // pilar traseiro-dir
tBox(ct * 0.7, ch, ct * 0.7, pcCaseMat, -cw / 2 + ct * 0.35, y0 + ch / 2, cd / 2 - ct * 0.35); // pilar frontal-esq

// Grelha de ventilação no teto + botão power iluminado
const topGrillTex = canvasTex(256, 128, (g, w, h) => {
  g.fillStyle = '#F5F4F8'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#D5D8E2';
  for (let y = 12; y < h - 10; y += 12) for (let x = 14; x < w - 14; x += 12) {
    g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill();
  }
});
const topGrill = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.24), new THREE.MeshBasicMaterial({ map: topGrillTex }));
topGrill.rotation.x = -Math.PI / 2;
topGrill.position.set(-0.04, y0 + ch + 0.002, -0.02);
tower.add(topGrill);
// Botão Power RGB no topo frontal direito
tBox(0.022, 0.006, 0.022, new THREE.MeshBasicMaterial({ color: 0xFFB7D5 }), 0.26, y0 + ch + 0.003, 0.14);

// Fitas LED RGB internas no teto (ciclando cores RGB)
tBox(cw - ct * 2, 0.01, 0.01, makeRgbMat(0x55D6FF, 0), 0, y0 + ch - ct - 0.006, cd / 2 - 0.025);
tBox(0.01, 0.01, cd - ct * 2, makeRgbMat(0xFF6EC7, 2), cw / 2 - 0.025, y0 + ch - ct - 0.006, 0);

// Placa-mãe branca ATX montada na parede -z (com dissipadores VRM e 2 pentes RAM RGB)
tBox(0.36, 0.42, 0.016, pcWhitePart, -0.1, y0 + 0.31, -cd / 2 + ct + 0.01);
tBox(0.045, 0.18, 0.024, pcMetalMat, -0.24, y0 + 0.38, -cd / 2 + ct + 0.025); // dissipador VRM esq
tBox(0.18, 0.038, 0.024, pcMetalMat, -0.11, y0 + 0.48, -cd / 2 + ct + 0.025); // dissipador VRM topo
// 2 pentes de memória RAM brancos com barra RGB brilhante
[0.01, 0.036].forEach((rx, idx) => {
  tBox(0.014, 0.14, 0.026, pcWhitePart, rx, y0 + 0.38, -cd / 2 + ct + 0.026);
  tBox(0.01, 0.135, 0.008, new THREE.MeshBasicMaterial({ color: idx ? 0x9EE2FF : 0xFFB7DF }), rx, y0 + 0.38, -cd / 2 + ct + 0.041);
});

// Placa de vídeo (GPU branca) horizontal + faixa RGB lateral + cabo de energia branco
const gpu = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.068, 0.17, 2, 0.01), pcWhitePart);
gpu.position.set(-0.08, y0 + 0.22, -0.02);
gpu.castShadow = true;
tower.add(gpu);
tBox(0.34, 0.012, 0.008, new THREE.MeshBasicMaterial({ color: 0xFFB0DE }), -0.08, y0 + 0.22, 0.068);
// Cabo PCIe branco saindo da GPU para baixo
const pcieCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.02, y0 + 0.2, 0.04),
  new THREE.Vector3(0.03, y0 + 0.14, 0.06),
  new THREE.Vector3(0.02, y0 + 0.1, -0.04)
]);
tower.add(new THREE.Mesh(new THREE.TubeGeometry(pcieCurve, 10, 0.011, 6, false), pcWhitePart));

// Water-cooler na CPU (bloco branco com anel RGB brilhante) + 2 mangueiras ligadas ao radiador lateral
const cpuBlock = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.1, 0.075, 2, 0.014), pcWhitePart);
cpuBlock.position.set(-0.1, y0 + 0.38, -0.095);
tower.add(cpuBlock);
const cpuRing = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.007, 8, 20), new THREE.MeshBasicMaterial({ color: 0x9EE2FF }));
cpuRing.position.set(-0.1, y0 + 0.38, -0.056);
tower.add(cpuRing);

// Radiador vertical montado na lateral interna direita (parede -z, lado +x) + 2 mangueiras curvas
tBox(0.17, 0.37, 0.028, pcWhitePart, 0.2, y0 + 0.31, -cd / 2 + ct + 0.016);
[-0.015, 0.015].forEach((dy) => {
  const tubeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.05, y0 + 0.38 + dy, -0.08),
    new THREE.Vector3(0.06, y0 + 0.44 + dy, 0.01),
    new THREE.Vector3(0.18, y0 + 0.45 + dy, -0.11)
  ]);
  tower.add(new THREE.Mesh(new THREE.TubeGeometry(tubeCurve, 14, 0.011, 6, false), pcWhitePart));
});

// Helper de ventoinha RGB real (moldura branca + cavidade escura + anel LED + hélices brancas girando)
function makeRgbFan(size, rgbHex, x, y, z, rot) {
  const fg = new THREE.Group();
  const half = size / 2;
  const rim = size * 0.12;
  // 4 bordas da moldura quadrada branca (aberta no meio)
  [
    [size, 0.026, rim, 0, 0, -half + rim / 2],
    [size, 0.026, rim, 0, 0, half - rim / 2],
    [rim, 0.026, size, -half + rim / 2, 0, 0],
    [rim, 0.026, size, half - rim / 2, 0, 0]
  ].forEach(([w, h, d, px, py, pz]) => {
    const e = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), pcWhitePart);
    e.position.set(px, py, pz);
    fg.add(e);
  });
  // Fundo escuro da cavidade da ventoinha (faz as hélices se destacarem)
  const cav = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.43, size * 0.43, 0.008, 18), pcCavityMat);
  cav.position.y = -0.008;
  fg.add(cav);
  // Anel luminoso RGB animado
  const fanRgbMat = makeRgbMat(rgbHex, x * 4 + y * 3);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(size * 0.41, 0.009, 8, 22), fanRgbMat);
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 0.012;
  fg.add(halo);
  // Hélices brancas giratórias
  const blades = new THREE.Group();
  blades.position.y = 0.004;
  const hubM = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.14, size * 0.14, 0.014, 12), pcWhitePart);
  const hubLed = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.08, size * 0.08, 0.016, 12), fanRgbMat);
  blades.add(hubM, hubLed);
  for (let b = 0; b < 7; b++) {
    const bl = new THREE.Mesh(new THREE.BoxGeometry(size * 0.34, 0.005, size * 0.1), pcWhitePart);
    const a = (b / 7) * Math.PI * 2;
    bl.position.set(Math.cos(a) * size * 0.22, 0, Math.sin(a) * size * 0.22);
    bl.rotation.set(0.28, -a, 0);
    blades.add(bl);
  }
  fg.add(blades);
  fg.position.set(x, y, z);
  if (rot) fg.rotation.set(rot[0], rot[1], rot[2]);
  tower.add(fg);
  pcFans.push(blades);
}

// 3 fans RGB na base (puxando ar de baixo)
makeRgbFan(0.16, 0xFFB7DF, -0.17, y0 + ct + 0.014, 0.02);
makeRgbFan(0.16, 0xD8B4FF, 0.01, y0 + ct + 0.014, 0.02);
makeRgbFan(0.16, 0x9EE2FF, 0.19, y0 + ct + 0.014, 0.02);
// 2 fans RGB verticais montados no radiador interno (virados para frente +z, visíveis pelo vidro)
makeRgbFan(0.165, 0x9EE2FF, 0.2, y0 + 0.22, -cd / 2 + ct + 0.044, [Math.PI / 2, 0, 0]);
makeRgbFan(0.165, 0xFFB7DF, 0.2, y0 + 0.4, -cd / 2 + ct + 0.044, [Math.PI / 2, 0, 0]);
// 1 fan RGB traseiro de exaustão na parede esquerda (-x, virado para +x)
makeRgbFan(0.15, 0xD8B4FF, -cw / 2 + ct + 0.015, y0 + 0.38, -0.02, [0, 0, -Math.PI / 2]);

// Luz interna RGB colorida (-30% mais suave)
const pcGlow = new THREE.PointLight(0xFF6EC7, 0.95, 0.9);
pcGlow.position.set(0.0, y0 + 0.28, 0.02);
tower.add(pcGlow);

// 2 painéis de vidro temperado panorâmico (+z frontal e +x lateral sem coluna na quina)
const frontGlass = new THREE.Mesh(new THREE.PlaneGeometry(cw - ct, ch - ct * 2), pcGlassMat);
frontGlass.position.set(ct / 2, y0 + ch / 2, cd / 2 - 0.004);
const sideGlass = new THREE.Mesh(new THREE.PlaneGeometry(cd - ct, ch - ct * 2), pcGlassMat);
sideGlass.rotation.y = Math.PI / 2;
sideGlass.position.set(cw / 2 - 0.004, y0 + ch / 2, ct / 2);
tower.add(frontGlass, sideGlass);

tower.position.set(-2.22, 1.35, -2.42);
roomGroup.add(tower);

// Headphones + suporte metálico (no lugar do anterior)
const hp = new THREE.Group();
const standMat = new THREE.MeshStandardMaterial({ color: 0x8BBCEB, roughness: 0.35, metalness: 0.15 });
const hpPinkMat = createMat(0xF7C2B6, 0.48, 0.04);
const hpCreamMat = createMat(0xFFF7EE, 0.65, 0.02);

// Base circular metálica com borda elevada
const hpBaseOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.165, 0.036, 28), standMat);
hpBaseOuter.position.y = 0.018;
hpBaseOuter.castShadow = true; hpBaseOuter.receiveShadow = true;
const hpBaseRim = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.014, 10, 28), standMat);
hpBaseRim.rotation.x = Math.PI / 2; hpBaseRim.position.y = 0.036;
// Haste cilíndrica metálica
const hpPost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.044, 0.34, 20), standMat);
hpPost.position.y = 0.2; hpPost.castShadow = true;
// Apoio superior em "U" metálico (berço)
const cradleL = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.038, 0.14, 3, 0.014), standMat);
cradleL.position.set(-0.075, 0.39, 0); cradleL.rotation.z = -0.45; cradleL.castShadow = true;
const cradleR = new THREE.Mesh(new RoundedBoxGeometry(0.075, 0.038, 0.14, 3, 0.014), standMat);
cradleR.position.set(0.075, 0.39, 0); cradleR.rotation.z = 0.45; cradleR.castShadow = true;
const cradleMid = new THREE.Mesh(new RoundedBoxGeometry(0.09, 0.038, 0.14, 3, 0.014), standMat);
cradleMid.position.set(0, 0.365, 0);
hp.add(hpBaseOuter, hpBaseRim, hpPost, cradleL, cradleR, cradleMid);

// Arco dos headphones (faixa larga rosa pêssego)
const bandCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0, 0.18, -0.145),
  new THREE.Vector3(0, 0.33, -0.135),
  new THREE.Vector3(0, 0.435, -0.065),
  new THREE.Vector3(0, 0.455, 0),
  new THREE.Vector3(0, 0.435, 0.065),
  new THREE.Vector3(0, 0.33, 0.135),
  new THREE.Vector3(0, 0.18, 0.145)
]);
const bandGeo = new THREE.TubeGeometry(bandCurve, 32, 0.024, 12, false);
bandGeo.scale(2.1, 1, 1); // deixa a faixa mais larga e achatada
const bandMesh = new THREE.Mesh(bandGeo, hpPinkMat);
bandMesh.castShadow = true;
hp.add(bandMesh);

// Conchas (earcups) creme e rosa pêssego com almofada interna
[-1, 1].forEach((side) => {
  const cup = new THREE.Group();
  cup.position.set(0, 0.165, side * 0.125);
  // Almofada interna fofa creme
  const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.064, 0.028, 12, 24), hpCreamMat);
  cushion.position.z = -side * 0.018;
  // Corpo central rosa pêssego
  const midRing = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.03, 24), hpPinkMat);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.z = side * 0.008;
  // Moldura externa creme
  const outerRim = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.018, 12, 24), hpCreamMat);
  outerRim.position.z = side * 0.025;
  // Miolo externo rosa pêssego
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.018, 22), hpPinkMat);
  cap.rotation.x = Math.PI / 2;
  cap.position.z = side * 0.028;
  cup.add(cushion, midRing, outerRim, cap);
  cup.traverse((c) => { if (c.isMesh) c.castShadow = true; });
  hp.add(cup);
});

hp.position.set(-1.45, 1.35, -2.35);
hp.rotation.y = 0.55;
roomGroup.add(hp);

// Vaso de tulipas
cyl(0.06, 0.07, 0.3, C.pearl, -1.7, 1.5, -2.58);
[-0.03, 0.03].forEach((dx, i) => {
  cyl(0.008, 0.008, 0.3, C.mint, -1.7 + dx, 1.8, -2.58);
  ball(0.05, 0.08, 0.05, C.pink, -1.7 + dx, 1.98 + i * 0.03, -2.58);
});

// Xícara creme com moranguinhos, chocolate quente, marshmallows, pires lilás e fumaça animada
const mugGroup = new THREE.Group();
const steamPuffs = [];

// 1) Pires xadrez lilás pastel suave (LatheGeometry com borda levemente levantada)
const saucerTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#EFE3F5'; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(210, 178, 224, 0.42)';
  for (let i = 0; i < w; i += 24) {
    g.fillRect(i, 0, 12, h);
    g.fillRect(0, i, w, 12);
  }
});
const saucerPts = [
  new THREE.Vector2(0.0, 0.0),
  new THREE.Vector2(0.09, 0.0),
  new THREE.Vector2(0.145, 0.018),
  new THREE.Vector2(0.147, 0.024),
  new THREE.Vector2(0.088, 0.009),
  new THREE.Vector2(0.0, 0.009)
];
const saucerMesh = new THREE.Mesh(
  new THREE.LatheGeometry(saucerPts, 32),
  new THREE.MeshStandardMaterial({ map: saucerTex, roughness: 0.32, metalness: 0.04 })
);
saucerMesh.castShadow = true; saucerMesh.receiveShadow = true;
mugGroup.add(saucerMesh);

// 2) Xícara cônica arredondada creme brilhante com estampa de mini moranguinhos rosa
const mugTex = canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#F7F3CE'; g.fillRect(0, 0, w, h);
  // Padrão delicado de mini moranguinhos rosa com folhinha verde
  const dots = [
    [45, 70], [115, 115], [185, 62], [255, 130], [325, 75], [395, 118], [465, 68],
    [75, 175], [150, 200], [220, 165], [295, 205], [365, 172], [435, 202]
  ];
  dots.forEach(([sx, sy]) => {
    g.fillStyle = '#F28B8C';
    g.beginPath(); g.arc(sx, sy, 5.2, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#92BE85';
    g.beginPath(); g.ellipse(sx, sy - 5, 4.5, 2.2, 0, 0, Math.PI * 2); g.fill();
  });
});
const mugPts = [
  new THREE.Vector2(0.0, 0.008),
  new THREE.Vector2(0.068, 0.008),
  new THREE.Vector2(0.092, 0.025),
  new THREE.Vector2(0.098, 0.065),
  new THREE.Vector2(0.088, 0.115),
  new THREE.Vector2(0.072, 0.162),
  new THREE.Vector2(0.066, 0.165),
  new THREE.Vector2(0.062, 0.158),
  new THREE.Vector2(0.068, 0.115),
  new THREE.Vector2(0.066, 0.022),
  new THREE.Vector2(0.0, 0.022)
];
const mugMat = new THREE.MeshStandardMaterial({ map: mugTex, roughness: 0.24, metalness: 0.04 });
const mugMesh = new THREE.Mesh(new THREE.LatheGeometry(mugPts, 32), mugMat);
mugMesh.castShadow = true; mugMesh.receiveShadow = true;
mugGroup.add(mugMesh);

// Alça arredondada creme na lateral direita
const mugHandleCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.073, 0.132, 0),
  new THREE.Vector3(0.118, 0.132, 0),
  new THREE.Vector3(0.125, 0.088, 0),
  new THREE.Vector3(0.092, 0.048, 0)
]);
const mugHandle = new THREE.Mesh(
  new THREE.TubeGeometry(mugHandleCurve, 18, 0.013, 10, false),
  createMat(0xF7F3CE, 0.24, 0.04)
);
mugHandle.castShadow = true;
mugGroup.add(mugHandle);

// 3) Chocolate quente dentro da xícara + 4 marshmallows brancos boiando
const cocoa = new THREE.Mesh(
  new THREE.CylinderGeometry(0.066, 0.066, 0.012, 24),
  createMat(0x522F26, 0.18, 0.04)
);
cocoa.position.y = 0.138;
mugGroup.add(cocoa);

const marshGeo = new RoundedBoxGeometry(0.028, 0.022, 0.026, 2, 0.007);
const marshMat = createMat(0xFFFDFB, 0.85, 0);
[
  [-0.022, 0.144, 0.014, [0.15, 0.3, -0.1]],
  [0.022, 0.143, 0.016, [-0.1, -0.4, 0.18]],
  [0.002, 0.144, -0.022, [0.2, 0.1, 0.12]],
  [0.030, 0.142, -0.010, [-0.18, 0.5, -0.15]]
].forEach(([mx, my, mz, mr]) => {
  const m = new THREE.Mesh(marshGeo, marshMat);
  m.position.set(mx, my, mz);
  m.rotation.set(mr[0], mr[1], mr[2]);
  m.castShadow = true;
  mugGroup.add(m);
});

// 4) Fumaça animada (sobe em movimento sinuoso e vai desaparecendo aos poucos)
const steamTex = canvasTex(64, 64, (g, w, h) => {
  const gr = g.createRadialGradient(32, 32, 4, 32, 32, 30);
  gr.addColorStop(0, 'rgba(255,255,255,0.85)');
  gr.addColorStop(0.55, 'rgba(255,255,255,0.35)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
});
for (let i = 0; i < 6; i++) {
  const sm = new THREE.SpriteMaterial({ map: steamTex, transparent: true, opacity: 0.45, depthWrite: false });
  const sp = new THREE.Sprite(sm);
  sp.userData = { offset: i / 6, baseX: (i % 2 ? 0.012 : -0.012), baseZ: ((i % 3) - 1) * 0.012 };
  mugGroup.add(sp);
  steamPuffs.push(sp);
}

mugGroup.position.set(-1.52, 1.35, -1.95); // perto do teclado/gabinete, fora do mousepad
mugGroup.rotation.y = -0.35;
roomGroup.add(mugGroup);

// Estante baixa arredondada verde-sálvia e creme com livros (Sobre Mim)
const shelfGroup = new THREE.Group();
const SH_GREEN = 0x99B791;
const SH_GREEN_MID = 0xAFC7A2;
const SH_CREAM = 0xEFE1D2;
const SH_WOOD = 0xB88766;

function sBox(w, h, d, r, color, x, y, z, rot) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), createMat(color, 0.72, 0.02));
  m.position.set(x, y, z);
  if (rot) m.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  m.castShadow = true; m.receiveShadow = true;
  shelfGroup.add(m);
  return m;
}
function addBook(w, h, d, coverColor, x, y, z, rot) {
  const bg = new THREE.Group();
  const cover = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.01), createMat(coverColor, 0.65, 0.02));
  cover.castShadow = true; cover.receiveShadow = true;
  const pages = new THREE.Mesh(new THREE.BoxGeometry(w * 0.92, h * 0.94, d * 0.84), createMat(0xFFFDF8, 0.85, 0));
  pages.position.x = w * 0.05;
  bg.add(cover, pages);
  bg.position.set(x, y, z);
  if (rot) bg.rotation.set(rot[0] || 0, rot[1] || 0, rot[2] || 0);
  shelfGroup.add(bg);
  return bg;
}

// Pezinhos de madeira
[[-0.22, -0.56], [0.22, -0.56], [-0.22, 0.56], [0.22, 0.56]].forEach(([fx, fz]) => {
  sBox(0.14, 0.1, 0.14, 0.02, SH_WOOD, fx, 0.05, fz);
});
// Laterais arredondadas verde-sálvia + fundo creme
sBox(0.66, 1.32, 0.14, 0.055, SH_GREEN, 0, 0.72, -0.66);
sBox(0.66, 1.32, 0.14, 0.055, SH_GREEN, 0, 0.72, 0.66);
const backBoard = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.05, 1.2), createMat(SH_CREAM, 0.8, 0));
backBoard.position.set(-0.28, 0.68, 0);
backBoard.receiveShadow = true;
shelfGroup.add(backBoard);
// 3 prateleiras arredondadas (creme embaixo, verde no meio, creme em cima)
sBox(0.58, 0.11, 1.2, 0.04, SH_CREAM, 0.01, 0.16, 0);
sBox(0.58, 0.11, 1.2, 0.04, SH_GREEN_MID, 0.01, 0.68, 0);
sBox(0.58, 0.11, 1.2, 0.04, SH_CREAM, 0.01, 1.2, 0);

// Livros no topo (5 livros em pé juntos à esquerda)
const topCols = [0xD9A27E, 0xB4D0CE, 0xE6A58A, 0xEED591, 0xD9968A];
topCols.forEach((col, i) => {
  addBook(0.32, 0.36 + (i % 2) * 0.02, 0.065, col, -0.02, 1.435 + (i % 2) * 0.01, -0.45 + i * 0.072);
});

// Prateleira do meio: 2 livros empilhados à esquerda + 3 pequenos à direita (um inclinado)
addBook(0.34, 0.07, 0.42, 0xE6A187, 0.02, 0.775, -0.26);
addBook(0.32, 0.07, 0.4, 0xA8C5BE, 0.03, 0.848, -0.27);
addBook(0.24, 0.28, 0.055, 0xE2C4BA, 0, 0.88, 0.54);
addBook(0.24, 0.27, 0.055, 0xA8C2C8, 0, 0.875, 0.475);
addBook(0.22, 0.25, 0.055, 0xD8A878, 0.02, 0.865, 0.36, [0.35, 0, 0]);

// Prateleira de baixo: 1 livro ilustrado grande deitado + 2 em pé à direita
const picCoverTex = canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#B8DEDB'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#FFFDF9'; g.beginPath(); g.arc(128, 128, 62, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#F7C2B6'; g.beginPath(); g.arc(105, 118, 22, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#F3D692'; g.beginPath(); g.arc(152, 134, 24, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#E89578'; g.fillRect(60, 200, 136, 16);
});
const picBook = addBook(0.38, 0.065, 0.46, 0xB8DEDB, 0.04, 0.252, -0.22);
const picTop = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.42), new THREE.MeshBasicMaterial({ map: picCoverTex }));
picTop.rotation.x = -Math.PI / 2;
picTop.position.set(0, 0.034, 0);
picBook.add(picTop);
addBook(0.24, 0.27, 0.055, 0x9BB5BE, 0, 0.355, 0.54);
addBook(0.24, 0.26, 0.055, 0xD6A784, 0, 0.35, 0.475);

shelfGroup.position.set(-2.28, 0, 1.76);
registerInteractive(shelfGroup, 'sobre', 'Sobre Mim', new THREE.Vector3(3.2, 1.1, 0.5), 0.7);


// Prateleira flutuante (decoração fixa)
wallShelfGroup.traverse((c) => { if (c.isMesh) c.castShadow = true; });
roomGroup.add(wallShelfGroup);
registerInteractive(fairyGroup, 'lights', 'Pisca-Pisca (Clique p/ apagar)', null);
registerInteractive(cinnaNeonGroup, 'neonSign', 'LED Cinnamoroll (Clique p/ apagar)', null);
cinnaNeonGroup.traverse((c) => { if (c.isMesh) c.castShadow = false; });
applyFairyLights(true, true);
// Partículas
const particleCount = 70;
const posArray = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  posArray[i * 3] = (Math.random() - 0.5) * 9;
  posArray[i * 3 + 1] = Math.random() * 6;
  posArray[i * 3 + 2] = (Math.random() - 0.5) * 9;
}
const particlesGeo = new THREE.BufferGeometry();
particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const starParticles = new THREE.Points(
  particlesGeo,
  new THREE.PointsMaterial({ size: 0.08, color: 0xFFFFFF, transparent: true, opacity: 0.8 })
);
scene.add(starParticles);

// ==========================================
// 6. RAYCASTING
// ==========================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2(10, 10);
const tooltip = document.getElementById('hover-tooltip');
const tooltipText = document.getElementById('tooltip-text');
const modalOverlay = document.getElementById('modal-overlay');
let hoveredObject = null;
let pointerMoved = true;
let downPos = null;

function updatePointer(e) {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  tooltip.style.transform = `translate(${e.clientX + 14}px, ${e.clientY + 14}px)`;
  pointerMoved = true;
}

canvas.addEventListener('pointermove', updatePointer);
canvas.addEventListener('pointerdown', (e) => {
  updatePointer(e); // essencial para touch (sem hover prévio)
  downPos = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('pointerup', (e) => {
  if (!downPos) return;
  const dragged = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6;
  downPos = null;
  if (dragged || !modalOverlay.classList.contains('hidden')) return;
  const hit = pickObject();
  if (hit) {
    if (hit.userData.key === 'lights') {
      applyFairyLights(!fairyLightsOn);
      tooltipText.textContent = fairyGroup.userData.label;
    } else if (hit.userData.key === 'neonSign') {
      toggleCinnaNeon();
      tooltipText.textContent = cinnaNeonGroup.userData.label;
    } else {
      focusAndOpenModal(hit.userData.key);
    }
  }
});

function pickObject() {
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(interactables, true);
  if (!hits.length) return null;
  const key = hits[0].object.userData.key;
  return interactables.find((i) => i.userData.key === key) || null;
}

function setHover(obj) {
  if (hoveredObject === obj) return;
  const noScale = (o) => o.userData.key === 'lights' || o.userData.key === 'neonSign';
  if (hoveredObject && !noScale(hoveredObject)) gsap.to(hoveredObject.scale, { x: 1, y: 1, z: 1, duration: 0.2 });
  hoveredObject = obj;
  if (obj) {
    if (!noScale(obj)) gsap.to(obj.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.25 });
    tooltipText.textContent = obj.userData.label;
    tooltip.classList.remove('hidden');
    document.body.style.cursor = 'pointer';
  } else {
    tooltip.classList.add('hidden');
    document.body.style.cursor = 'default';
  }
}

// ==========================================
// 7. CÂMERA + MODAIS
// ==========================================
const modalTitle = document.getElementById('modal-title');
const modalIcon = document.getElementById('modal-icon');
const modalBody = document.getElementById('modal-body');

function focusAndOpenModal(key) {
  const obj = interactables.find((o) => o.userData.key === key);
  if (!obj) { openModal(key); return; }
  setHover(null);
  const p = new THREE.Vector3();
  obj.getWorldPosition(p);
  p.y += obj.userData.focusLift || 0;
  const o = obj.userData.focusOffset;
  gsap.killTweensOf(camera.position);
  gsap.killTweensOf(controls.target);
  gsap.to(camera.position, { x: p.x + o.x, y: p.y + o.y, z: p.z + o.z, duration: 0.85, ease: 'power3.out' });
  gsap.to(controls.target, {
    x: p.x, y: p.y, z: p.z, duration: 0.85, ease: 'power3.out',
    onComplete: () => openModal(key)
  });
}

function openModal(key) {
  const data = PORTFOLIO_DATA[key];
  if (!data) return;
  modalIcon.textContent = data.icon;
  modalTitle.textContent = data.title;
  modalBody.innerHTML = data.html;
  modalOverlay.classList.remove('hidden');

  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText('seu-email@exemplo.com'); } catch (_) { }
      copyBtn.textContent = 'COPIADO! ✨';
      copyBtn.classList.add('active');
      setTimeout(() => { copyBtn.textContent = 'COPIAR'; copyBtn.classList.remove('active'); }, 1800);
    });
  }
  const audioBtn = document.getElementById('modal-audio-btn');
  if (audioBtn) audioBtn.addEventListener('click', toggleAudio);
}

function closeModal() {
  modalOverlay.classList.add('hidden');
}

function resetCamera() {
  closeModal();
  gsap.killTweensOf(camera.position);
  gsap.killTweensOf(controls.target);
  gsap.to(camera.position, { x: DEFAULT_CAM_POS.x, y: DEFAULT_CAM_POS.y, z: DEFAULT_CAM_POS.z, duration: 0.9, ease: 'power2.inOut' });
  gsap.to(controls.target, { x: DEFAULT_TARGET.x, y: DEFAULT_TARGET.y, z: DEFAULT_TARGET.z, duration: 0.9, ease: 'power2.inOut' });
}

document.getElementById('close-modal').addEventListener('click', resetCamera);
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) resetCamera(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape') resetCamera(); });
document.getElementById('reset-cam')?.addEventListener('click', resetCamera);
// Duplo clique/toque fora dos objetos volta para a visão padrão
canvas.addEventListener('dblclick', () => { if (!pickObject()) resetCamera(); });


// ==========================================
// 8. SINTETIZADOR (WEB AUDIO)
// ==========================================
let audioCtx = null;
let masterGain = null;
let synthInterval = null;
let isPlayingAudio = false;

function playNote(freq) {
  const t = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.001, t);
  gain.gain.exponentialRampToValueAtTime(0.05, t + 0.3);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(t);
  osc.stop(t + 2.3);
}

function toggleAudio() {
  const icon = document.getElementById('audio-icon');
  const btn = document.getElementById('audio-toggle');
  if (!isPlayingAudio) {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 1;
      // Eco simples para ar "dreamy"
      const delay = audioCtx.createDelay(1.0);
      delay.delayTime.value = 0.45;
      const fb = audioCtx.createGain();
      fb.gain.value = 0.4;
      masterGain.connect(audioCtx.destination);
      masterGain.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      delay.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const notes = [329.63, 392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 392.0]; // Em9 arpejo
    let step = 0;
    synthInterval = setInterval(() => playNote(notes[step++ % notes.length]), 800);
    isPlayingAudio = true;
    if (icon) icon.textContent = 'ON';
    btn?.classList.add('active');
  } else {
    clearInterval(synthInterval);
    isPlayingAudio = false;
    if (icon) icon.textContent = 'OFF';
    btn?.classList.remove('active');
  }
}
document.getElementById('audio-toggle')?.addEventListener('click', toggleAudio);

// ==========================================
// 9. LOOP
// ==========================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  starParticles.rotation.y = t * 0.05;
  starParticles.position.y = Math.sin(t * 0.5) * 0.15;
  pcFans.forEach((f) => { f.rotation.y = t * 5; });
  // Ciclo RGB contínuo nas ventoinhas, fitas LED e luz interna do gabinete
  pcGlow.color.setHSL((t * 0.12) % 1, 0.85, 0.5);
  pcRgbMats.forEach((m) => {
    m.color.setHSL(((t * 0.12) + m.userData.phase * 0.08) % 1, 0.85, 0.54);
  });
  if (fairyLightsOn) {
    fairyBulbs.forEach((b) => {
      b.material.emissiveIntensity = 1.65 + Math.sin(t * 2.4 + b.userData.phase) * 0.35;
    });
  }
  // Fumaça da xícara subindo, abrindo e desaparecendo suavemente
  steamPuffs.forEach((sp) => {
    const p = (t * 0.24 + sp.userData.offset) % 1;
    sp.position.set(
      sp.userData.baseX + Math.sin(t * 1.8 + sp.userData.offset * 6) * 0.022 + p * 0.04,
      0.165 + p * 0.22,
      sp.userData.baseZ + Math.cos(t * 1.5 + sp.userData.offset * 6) * 0.014
    );
    const sc = 0.045 + p * 0.085;
    sp.scale.set(sc, sc * 1.15, 1);
    // Aparece suave no começo e desaparece ao subir
    sp.material.opacity = Math.sin(p * Math.PI) * 0.55;
  });

  // Raycast só quando o ponteiro se move (otimização)
  if (pointerMoved) {
    pointerMoved = false;
    if (modalOverlay.classList.contains('hidden')) setHover(pickObject());
    else setHover(null);
  }

  controls.target.x = THREE.MathUtils.clamp(controls.target.x, -2.6, 2.6);
  controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.3, 3.6);
  controls.target.z = THREE.MathUtils.clamp(controls.target.z, -2.6, 2.6);
  controls.update();
  renderer.render(scene, camera);
  cssRenderer.domElement.style.visibility = modalOverlay.classList.contains('hidden') ? 'visible' : 'hidden';
  cssRenderer.render(cssScene, camera);
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  // Em telas estreitas, afasta a câmera para caber o quarto
  camera.fov = camera.aspect < 0.8 ? 60 : 42;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  cssRenderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', onResize);
onResize();

function hideLoader() {
  setTimeout(() => document.getElementById('loader')?.classList.add('fade-out'), 500);
}
if (document.readyState === 'complete') hideLoader();
else window.addEventListener('load', hideLoader);

animate();
