// Architectural Portfolio Data & Logic
const projectsData = [
    {
        id: 1,
        title: "ATTACCA : 상처와 치유의 악장",
        subtitle: "쉼 없이 다음 악장으로 바로 이어서 진행한다",
        category: "residential",
        year: "스튜디오 설계 프로젝트 01",
        location: "성남시 분당구 백현동 일대",
        area: "지상 2층, 지하 1층 주거공간 / 중정 및 옥상 테라스",
        structure: "철근콘크리트 구조 (노출콘크리트 마감) + 루버 일조 제어 시스템",
        specs: [
            { label: "대지위치", val: "성남시 분당구 백현동 일대" },
            { label: "지역지구", val: "제1종전용주거지역, 지구단위계획구역" },
            { label: "주용도", val: "단독주택 (중정형 힐링 레지던스)" },
            { label: "건축규모", val: "지하 1층 / 지상 2층, 최고높이 9.8m" },
            { label: "주요구조", val: "철근콘크리트(RC) + 수직 루버 스크린" },
            { label: "공간특징", val: "사계절 중정, 선큰 가든, 스킵플로어, 천창(Top-light)" }
        ],
        concept: "음악 용어인 'ATTACCA(악장과 악장 사이를 쉼 없이 바로 이어서 연주하는 기법)'에서 착안하여, 거주자의 삶에서 '기억의 막장을 끊지 않고 상처와 치유를 연속적으로 이어 마주하는 집'을 계획했습니다.<br><br>외부에 대해서는 견고한 노출콘크리트 매스로 사적 영역을 보호하며, 중심부에 자연광이 쏟아지는 사계절 중정과 선큰 가든, 수직 루버를 배치하여 시간과 계절에 따라 변화하는 빛의 궤적 속에서 심리적 치유와 일상의 회복을 누릴 수 있도록 구성하였습니다.",
        panelImage: "images/project1_attacca.jpg",
        detailImages: [
            { src: "images/p1_render_night.jpg", title: "야경 투시도 (Night Exterior Rendering)" },
            { src: "images/p1_axonometric.jpg", title: "층별 엑소노메트릭 분해 다이어그램 (Axonometric Process)" },
            { src: "images/p1_floorplans.jpg", title: "도면 및 단면 상세 (Plans & Sections)" }
        ]
    },
    {
        id: 2,
        title: "獨立 : 떠나기 위한 돛이자, 머물기 위한 그늘",
        subtitle: "자립을 향한 항해와 쉼을 품은 도심 복합공간",
        category: "public",
        year: "스튜디오 설계 프로젝트 02",
        location: "경기도 성남시 분당구 정자동 219-4 일원",
        area: "대지 1,711.7㎡ / 연면적 2,858.59㎡ (지하면적 698.97㎡)",
        structure: "일반철골구조 + 집성목(Glulam) + 텐실 패브릭 루프",
        specs: [
            { label: "대지위치", val: "경기도 성남시 분당구 정자동 219-4 일원" },
            { label: "대지면적", val: "1,711.70 ㎡" },
            { label: "건축면적", val: "약 960 ~ 1,013 ㎡" },
            { label: "연면적", val: "2,858.59 ㎡ (지하면적 698.97 ㎡)" },
            { label: "건폐율 / 용적률", val: "건폐율 59.2% / 용적률 145.86%" },
            { label: "주요구조 / 층수", val: "철골구조 + 목구조 하이브리드 / 지하 1층, 지상 4층" }
        ],
        concept: "<strong>Core Question:</strong> 학교, 주거, 공원, 상업시설이 밀집된 정자동 일대에서 '개인의 다름과 독립성을 지키면서도 어떻게 자연스럽게 공존하고 교류할 것인가?'라는 물음에서 출발했습니다.<br><br>자립(獨立)을 준비하고 새로운 세상으로 나아가는 청년들에게는 <strong>'떠나기 위한 힘찬 돛'</strong>이 되어주고, 바쁜 도시 일상에 지친 이들에게는 잠시 쉬어갈 수 있는 <strong>'머물기 위한 그늘'</strong>을 선사합니다. 계단형 입체 보행 테라스와 텐실 캐노피를 통해 실내외가 유기적으로 호흡하며 교육, 창작, 전시, 커뮤니티가 어우러지는 열린 복합문화플랫폼을 지향합니다.",
        panelImage: "images/project2_independent.jpg",
        detailImages: [
            { src: "images/p2_perspective.jpg", title: "메인 조감도 및 테라스 프레임 (Main Perspective)" },
            { src: "images/p2_sections.jpg", title: "종횡단면도 및 내부 프로그램 (Sections & Spatial Program)" }
        ]
    },
    {
        id: 3,
        title: "동행 (同行) : 숲에게 길을 묻다",
        subtitle: "자연의 패턴과 인간의 동선이 공명하며 성장하는 입체 문화 거점",
        category: "cultural",
        year: "스튜디오 설계 프로젝트 03",
        location: "도시 녹지축 및 가로 연계 대상지",
        area: "지상 7층, 지하 1층 복합문화시설",
        structure: "철근콘크리트(RC) + 다이아그리드(Diagrid) 입체 외피 시스템",
        specs: [
            { label: "대지위치", val: "도시 녹지축 및 가로 연계 대상지" },
            { label: "건축용도", val: "문화 및 집회시설, 근린생활시설, 전시/공연 플랫폼" },
            { label: "구조시스템", val: "다이아그리드(Diagrid) 외피 + 중앙 코어 아트리움" },
            { label: "핵심개념", val: "동행(同行), 공명(共鳴), 성장(成長)" },
            { label: "주요공간", val: "수직 숲 아트리움, 붉은 나선 동선 리본, 옥상 전망정원" }
        ],
        concept: "숲속 나뭇가지와 유기적 생장 패턴에서 추출한 다이아그리드 외피가 건물을 부드럽게 감싸며, 내부는 지상부터 옥상 정원까지 연속적으로 상승하는 <strong>'붉은 수직 동선 리본'</strong>이 보이드 공간을 가로지릅니다.<br><br>방문객들은 수직으로 펼쳐진 숲길을 산책하듯 오르내리며 층마다 다른 예술 전시와 도시의 파노라마 조망을 경험합니다. 인공적인 건축물이 자연의 숲과 동행하며 사람과 사람, 예술과 도시가 서로 공명하고 성장하는 문화적 거점을 구축했습니다.",
        panelImage: "images/project3_accompany.jpg",
        detailImages: [
            { src: "images/p3_perspective.jpg", title: "다이아그리드 외피 & 조감 투시도 (Perspective Views)" },
            { src: "images/p3_section.jpg", title: "종단면도 및 보이드 수직 동선 체계 (Cross Section & Flow)" }
        ]
    }
];

// --- 1. Project Modal Logic ---
function openProjectModal(id) {
    const project = projectsData.find(p => p.id === id);
    if (!project) return;

    const modalBody = document.getElementById('modal-content-body');
    modalBody.innerHTML = `
        <div style="margin-bottom: 1.5rem; border-bottom: 1px solid var(--border); padding-bottom: 1.2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <span style="color: var(--accent); font-size: 0.85rem; font-weight: 700; letter-spacing: 1px;">${project.year}</span>
                <span class="badge" style="background: var(--surface-hover);">${project.category.toUpperCase()}</span>
            </div>
            <h2 style="font-family: var(--font-heading); font-size: 2.2rem; margin: 0.4rem 0 0.4rem 0; color: #fff;">${project.title}</h2>
            <p style="color: var(--accent); font-size: 1.05rem; font-weight: 500;">"${project.subtitle}"</p>
        </div>

        <!-- 1. 패널 원본 보기 섹션 -->
        <div style="margin-bottom: 2rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem;">
                <h4 style="color: var(--accent); font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                    <span>📐</span> 건축 설계 패널 원본 (Full Board Presentation)
                </h4>
                <a href="${project.panelImage}" target="_blank" download style="color: var(--text-secondary); font-size: 0.85rem; text-decoration: none; padding: 4px 10px; background: rgba(255,255,255,0.06); border-radius: 4px; border: 1px solid var(--border);">
                    전체화면 새 창 열기 ↗
                </a>
            </div>
            <div style="position: relative; background: #000; border-radius: var(--radius-sm); border: 1px solid var(--border); overflow: hidden; text-align: center; max-height: 520px; overflow-y: auto;">
                <img src="${project.panelImage}" style="width: 100%; display: block; object-fit: contain;" alt="${project.title} 패널 원본">
            </div>
            <p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 0.4rem; text-align: right;">* 스크롤하여 패널 전체 다이어그램 및 도면을 탐색할 수 있습니다.</p>
        </div>

        <!-- 2. 설계 개요 (Project Specifications) -->
        <div style="margin-bottom: 2rem;">
            <h4 style="margin-bottom: 0.8rem; color: var(--accent); font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                <span>📋</span> 설계 개요 (Project Outline & Specs)
            </h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 0.8rem; background: var(--surface); padding: 1.3rem; border-radius: var(--radius-sm); border: 1px solid var(--border);">
                ${project.specs.map(s => `
                    <div style="display: flex; flex-direction: column; gap: 2px;">
                        <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 600;">${s.label}</span>
                        <strong style="color: var(--text-primary); font-size: 0.95rem;">${s.val}</strong>
                    </div>
                `).join('')}
            </div>
        </div>

        <!-- 3. 설계 의도 및 개념 (Design Concept) -->
        <div style="margin-bottom: 2rem; background: rgba(217, 140, 77, 0.05); border-left: 3px solid var(--accent); padding: 1.4rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
            <h4 style="margin-bottom: 0.6rem; color: var(--accent); font-size: 1.1rem;">💡 설계 개념 및 프로세스 (Design Statement)</h4>
            <div style="color: var(--text-secondary); line-height: 1.85; font-size: 0.95rem;">
                ${project.concept}
            </div>
        </div>

        <!-- 4. 주요 세부 다이어그램 및 렌더링 -->
        <div style="display: flex; flex-direction: column; gap: 1.4rem; margin-bottom: 1.5rem;">
            <h4 style="color: var(--accent); font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                <span>🔍</span> 주요 상세 도면 및 다이어그램 확대
            </h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.2rem;">
                ${project.detailImages.map(img => `
                    <div style="background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-sm); overflow: hidden; display: flex; flex-direction: column;">
                        <img src="${img.src}" style="width: 100%; height: 220px; object-fit: cover;" loading="lazy" alt="${img.title}">
                        <div style="padding: 0.8rem 1rem; font-size: 0.88rem; font-weight: 600; color: var(--text-secondary); border-top: 1px solid var(--border);">
                            ${img.title}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        
        <div style="margin-top: 2rem; padding-top: 1.2rem; border-top: 1px solid var(--border); text-align: right;">
            <button class="btn-primary" onclick="closeProjectModal()" style="cursor: pointer; border: none;">
                확인 및 닫기
            </button>
        </div>
    `;

    document.getElementById('project-modal').classList.add('show');
}

function closeProjectModal(e) {
    if (!e || e.target.id === 'project-modal' || e.target.classList.contains('btn-close') || e.target.tagName === 'A') {
        document.getElementById('project-modal').classList.remove('show');
    }
}

// --- 2. Filter Button Logic ---
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        document.querySelectorAll('.project-card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// --- 3. Three.js Interactive 3D Massing Viewer (13주차 MCP 연계 데모) ---
let scene, camera, renderer, controls, massGroup;
let isWireframe = false;
let isRotating = false;

function initThreeViewer() {
    const container = document.getElementById('three-canvas-wrap');
    if (!container) return;

    // Scene & Camera
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0c10);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(25, 20, 30);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // OrbitControls
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2 - 0.02; // Don't go below ground

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = true;
    scene.add(dirLight);

    const dirLight2 = new THREE.DirectionalLight(0x38bdf8, 0.3);
    dirLight2.position.set(-20, 10, -20);
    scene.add(dirLight2);

    // Architectural Ground Grid
    const gridHelper = new THREE.GridHelper(50, 50, 0x5eead4, 0x222a35);
    gridHelper.position.y = -0.01;
    scene.add(gridHelper);

    // Create Architectural Conceptual Masses (Simulation of Blender glTF export)
    massGroup = new THREE.Group();

    const clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.1
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.6
    });

    // Mass 1: Main Podium
    const podium = new THREE.Mesh(new THREE.BoxGeometry(16, 3, 12), clayMaterial);
    podium.position.set(0, 1.5, 0);
    podium.castShadow = true;
    podium.receiveShadow = true;
    podium.name = 'podium';
    massGroup.add(podium);

    // Mass 2: Tower Block (Cantilever)
    const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 10, 8), clayMaterial);
    tower.position.set(-2, 8, 1);
    tower.castShadow = true;
    tower.name = 'tower';
    massGroup.add(tower);

    // Mass 3: Glass Atrium / Void Connector
    const atrium = new THREE.Mesh(new THREE.BoxGeometry(6, 7, 7), glassMaterial);
    atrium.position.set(4, 5, -1);
    atrium.name = 'atrium';
    massGroup.add(atrium);

    // Mass 4: Floating Roof Canopy
    const roof = new THREE.Mesh(new THREE.BoxGeometry(18, 0.4, 14), clayMaterial);
    roof.position.set(0, 13.2, 0);
    roof.name = 'roof';
    massGroup.add(roof);

    scene.add(massGroup);

    // Resize Handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });

    // Animate Loop
    function animate() {
        requestAnimationFrame(animate);
        if (isRotating && massGroup) {
            massGroup.rotation.y += 0.005;
        }
        controls.update();
        renderer.render(scene, camera);
    }
    animate();

    // Button Events
    document.getElementById('btn-mode-wire').addEventListener('click', function() {
        isWireframe = !isWireframe;
        this.classList.toggle('active', isWireframe);
        massGroup.children.forEach(mesh => {
            mesh.material.wireframe = isWireframe;
        });
    });

    document.getElementById('btn-mode-rotate').addEventListener('click', function() {
        isRotating = !isRotating;
        this.classList.toggle('active', isRotating);
        this.innerText = isRotating ? 'Auto Rotate OFF' : 'Auto Rotate ON';
    });

    document.getElementById('btn-mode-reset').addEventListener('click', function() {
        camera.position.set(25, 20, 30);
        controls.target.set(0, 5, 0);
        if (massGroup) massGroup.rotation.y = 0;
        resetMassHighlight();
    });

    // Check if user has a custom gltf/glb file in models/ folder
    loadStaticGltfIfExists('models/building.glb');
}

// 4-1. GLTF / GLB Loader Logic
const gltfLoader = new THREE.GLTFLoader();

function loadStaticGltfIfExists(modelUrl) {
    gltfLoader.load(
        modelUrl,
        function (gltf) {
            console.log('Custom GLTF model loaded successfully:', modelUrl);
            applyLoadedModel(gltf.scene, '사용자 로컬 3D 모델 (building.glb)');
        },
        undefined,
        function (error) {
            // File doesn't exist yet, smoothly fallback to default conceptual mass
            console.log('No local models/building.glb found. Using procedural mass.');
        }
    );
}

function handleModelUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    gltfLoader.load(
        fileUrl,
        function (gltf) {
            applyLoadedModel(gltf.scene, file.name);
            URL.revokeObjectURL(fileUrl);
        },
        function (xhr) {
            document.getElementById('anno-title').innerText = `3D 모델 로딩 중... (${Math.round((xhr.loaded / xhr.total) * 100)}%)`;
        },
        function (err) {
            console.error('GLTF Load Error:', err);
            alert('.glb 또는 .gltf 모델을 파싱하는 중 오류가 발생했습니다. 올바른 3D 파일인지 확인해주세요.');
        }
    );
}

function applyLoadedModel(modelScene, modelName) {
    if (massGroup) {
        scene.remove(massGroup);
    }

    // Auto-center and normalize scale for user model
    const box = new THREE.Box3().setFromObject(modelScene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = maxDim > 0 ? (20 / maxDim) : 1;
    modelScene.scale.set(scale, scale, scale);

    // Center pivot
    modelScene.position.x = -center.x * scale;
    modelScene.position.y = -box.min.y * scale; // Sit on ground grid
    modelScene.position.z = -center.z * scale;

    massGroup = new THREE.Group();
    massGroup.add(modelScene);
    scene.add(massGroup);

    // Fit camera view
    camera.position.set(25, 20, 30);
    controls.target.set(0, 8, 0);

    document.getElementById('anno-title').innerText = `로드 완료: ${modelName}`;
    document.getElementById('anno-desc').innerText = `학생의 실제 3D 모델이 뷰어에 성공적으로 적용되었습니다. 마우스 드래그로 회전하거나 확대/축소하여 자유롭게 검토하세요.`;
}

// 3D Mass Highlight & Spatial Description
const partAnnotations = {
    podium: {
        title: "기단부 (Public Podium)",
        desc: "지상 1~2층에 위치하며 전면 보행 가로에 완전히 개방된 시민 커뮤니티 라운지 및 전시 홀입니다. 중량감 있는 석재 마감으로 도시 가로와 안정적인 접지면을 형성합니다."
    },
    tower: {
        title: "캔틸레버 매스 (Cantilever Tower)",
        desc: "하부 기단에서 4.5m 돌출된 캔틸레버 구조로 하부에 그늘진 진입 필로티를 형성하며, 상층부는 집중 연구 및 도서 열람실로 분리 배치하여 프라이버시를 확보했습니다."
    },
    atrium: {
        title: "유리 아트리움 (Light Void)",
        desc: "타워와 포디움을 관통하는 투명 유리 수직 코어로, 지하 선큰(Sunken) 공간까지 자연광을 굴절 투과시키고 공기의 부력 환기(Stack Effect)를 유도합니다."
    },
    roof: {
        title: "플로팅 캐노피 (Floating Roof Canopy)",
        desc: "수평성을 극대화한 경량 지붕으로 상부 일사열을 차단하고 옥상 테라스 정원에 조망형 쉼터를 제공합니다."
    }
};

function highlightPart(partName) {
    if (!massGroup) return;

    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    massGroup.children.forEach(mesh => {
        if (mesh.name === partName) {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x5eead4,
                roughness: 0.2,
                metalness: 0.3,
                emissive: 0x134e4a,
                wireframe: isWireframe
            });
        } else {
            mesh.material = new THREE.MeshStandardMaterial({
                color: 0x475569,
                roughness: 0.6,
                transparent: true,
                opacity: 0.35,
                wireframe: isWireframe
            });
        }
    });

    const info = partAnnotations[partName];
    if (info) {
        document.getElementById('anno-title').innerText = info.title;
        document.getElementById('anno-desc').innerText = info.desc;
    }
}

function resetMassHighlight() {
    if (!massGroup) return;
    document.querySelectorAll('.part-btn').forEach(btn => btn.classList.remove('active'));

    const clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        roughness: 0.3,
        metalness: 0.1,
        wireframe: isWireframe
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x5eead4,
        transparent: true,
        opacity: 0.45,
        roughness: 0.1,
        transmission: 0.6,
        wireframe: isWireframe
    });

    massGroup.children.forEach(mesh => {
        mesh.material = (mesh.name === 'atrium') ? glassMaterial : clayMaterial;
    });

    document.getElementById('anno-title').innerText = "전체 매스 (Overall Massing)";
    document.getElementById('anno-desc').innerText = "포디움과 타워, 유리 보이드의 중첩을 통해 도심 공공성과 내부 프로그램의 프라이버시를 동시에 확보한 입체 배치 계획입니다.";
}

// --- 4. Audience-Tailored 30-Sec Briefing Logic (김수현 학생 실제 보드 기반) ---
const briefingData = {
    concept: {
        tag: "PROJECT PHILOSOPHY & SPATIAL CONCEPT",
        title: "ATTACCA(악장의 연속)와 獨立(자립과 쉼), 그리고 동행의 공명",
        bullets: [
            "<strong>ATTACCA (상처와 치유의 악장):</strong> 쉼 없이 다음 악장으로 이어지는 음악 기법처럼, 삶의 기억과 상처를 외면하지 않고 건축적 보이드와 사계절 중정을 매개로 연속적인 치유의 공간으로 승화시켰습니다.",
            "<strong>獨立 (떠나기 위한 돛, 머물기 위한 그늘):</strong> 개인의 고유한 중심과 다름을 지우지 않은 채 타인과 자연스럽게 교류할 수 있는 오픈 테라스와 계단형 돛/그늘 매스 프로세스를 도입했습니다.",
            "<strong>동행 (同行):</strong> 자연의 나무와 숲의 생장 원리에서 영감을 받아, 건축적 외피와 공간이 서로 기대어 성장하는 유기적 형태 언어를 정립했습니다."
        ]
    },
    urban: {
        tag: "URBAN CONTEXT & FLOW",
        title: "정자동 및 분당 도심 맥락과 결합된 입체 공공 보행 네트워크",
        bullets: [
            "<strong>Core Question의 도출:</strong> 학교, 주거, 공원, 병원, 상업시설이 공존하는 분당 정자동 일대(대지 1,711.7㎡)의 분산된 이용자와 인프라를 하나의 유기적인 흐름으로 결집했습니다.",
            "<strong>수직 입체 보행 체계:</strong> 단순한 수평 보행로를 넘어, 각 층별 오픈 테라스와 중정, 외부 계단을 연계하여 보행자가 입체적으로 도시와 자연을 조망하며 이동할 수 있습니다.",
            "<strong>동행의 수직 리본 코어:</strong> 내부 중심부를 수직으로 관통하는 나선형 붉은 보행 동선(Ribbon Flow)을 통해 층간 단절을 해소하고 수직 문화 산책로를 완성했습니다."
        ]
    },
    structure: {
        tag: "STRUCTURE & FACADE SYSTEM",
        title: "다이아그리드(Diagrid) 외피, 철골-목구조 하이브리드 및 루버 시스템",
        bullets: [
            "<strong>다이아그리드(Diagrid) 입체 외피:</strong> 기하학적 대각 가새 시스템을 외피에 적용하여 내부 기둥을 최소화하고, 구조 자체가 건물의 독창적인 입면 파사드 디자인이 되도록 계획했습니다.",
            "<strong>철골 + 친환경 목구조(Glulam) 하이브리드:</strong> 대공간 구조적 안정성을 보장하는 스틸 프레임과 따뜻한 목재 집성재, 상부 텐실 패브릭 루프를 융합하여 친자연적인 공간감을 창출했습니다.",
            "<strong>수직 루버 및 빛의 우물(Top-light):</strong> ATTACCA 주거 프로젝트에 적용된 세로형 차양 루버와 천창을 통해 직사광을 부드럽게 걸러내고 사생활을 보호하는 환경조절 외피를 구현했습니다."
        ]
    },
    computational: {
        tag: "DIGITAL TOOLCHAIN & MASS PROCESS",
        title: "일조·향 분석과 매스 감산(Subtraction)·분절 알고리즘 프로세스",
        bullets: [
            "<strong>Mass Process (매스 분절 및 보이드 생성):</strong> 단일 큐브 매스에서 출발하여 방위별 일조(Sun Path) 분석과 도로 레벨에 맞춰 매스를 덜어내고(Subtraction), 중정과 테라스를 깎아내는 단계별 알고리즘 프로세스를 적용했습니다.",
            "<strong>디지털 다이어그램화:</strong> 층별 동선 흐름(Floor Circulation) 및 조닝 다이어그램, 엑소노메트릭(Axonometric) 입체 도면을 디지털 툴로 정밀하게 모델링하여 설계 의도를 시각화했습니다.",
            "<strong>AI & 웹 3D 연계:</strong> Three.js WebGL 인터랙티브 뷰어와 연동하여 3D 매스 및 조닝을 웹 브라우저에서 심사위원과 대중이 직관적으로 검토할 수 있도록 구축했습니다."
        ]
    }
};

function switchBriefing(type) {
    document.querySelectorAll('.r-tab').forEach(btn => btn.classList.remove('active'));
    event?.currentTarget?.classList.add('active');

    const data = briefingData[type];
    if (!data) return;

    const display = document.getElementById('briefing-display');
    display.innerHTML = `
        <div class="briefing-box">
            <span class="briefing-tag">${data.tag}</span>
            <h4 class="briefing-heading">${data.title}</h4>
            <ul class="briefing-list">
                ${data.bullets.map(b => `<li><span class="bullet-dot">▸</span> <span>${b}</span></li>`).join('')}
            </ul>
        </div>
    `;
}

// ==========================================================================
// 🤖 5. Floating AI Docent Chatbot Logic (하이브리드: 룰베이스 B + Gemini A)
// ==========================================================================

let userGeminiApiKey = localStorage.getItem('archi_gemini_key') || '';

// 5-1. 시나리오 룰베이스 답변 데이터베이스 (옵션 B: 키 없이 100% 동작)
const scenarioResponses = [
    {
        keywords: ["채광", "빛", "중정", "void", "보이드", "비움", "창", "자연광", "루버"],
        answer: "ATTACCA 프로젝트에서는 사계절 중정과 선큰 가든, 그리고 일조 제어용 수직 루버를 통해 직사광을 부드럽게 산란시켜 실내로 끌어들였습니다. 빛과 그림자의 궤적을 통해 심리적 치유와 안정감을 느끼도록 설계했습니다."
    },
    {
        keywords: ["다이아그리드", "구조", "외피", "외벽", "지탱", "철골", "기둥"],
        answer: "동행(同行) 프로젝트에서는 자연의 숲과 나무 생장 패턴에서 착안한 '다이아그리드(Diagrid)' 입체 외피를 적용했습니다. 대각 가새 시스템을 통해 기둥을 최소화하여 개방감을 극대화하고 구조 자체가 독창적인 파사드가 되도록 설계했습니다."
    },
    {
        keywords: ["독립", "정자동", "돛", "그늘", "커뮤니티", "테라스"],
        answer: "獨立(독립) 프로젝트는 분당 정자동 일대의 밀집된 도시 환경에서 출발했습니다. 청년들에게는 '떠나기 위한 힘찬 돛'이, 지친 이들에게는 '머물기 위한 그늘'이 되어주는 오픈 테라스와 텐실 루프 복합공간을 제안했습니다."
    },
    {
        keywords: ["연락처", "이메일", "인스타", "sns", "문의", "메일", "학번", "김수현"],
        answer: "신구대학교 건축학과 김수현 학생의 포트폴리오에 관심을 가져주셔서 감사합니다! 📧 학번: 2025135006 | 이메일: 2025135006@shingu.ac.kr 로 연락 주시면 상세한 설계 프로젝트 질의응답이 가능합니다."
    }
];

// 5-2. 챗봇 열기/닫기 토글
function toggleChatbot() {
    const windowEl = document.getElementById('chatbot-window');
    windowEl.classList.toggle('open');
    if (windowEl.classList.contains('open')) {
        document.getElementById('chatbot-input').focus();
    }
}

// 5-3. 추천 질문 칩 클릭 시 질문 자동 전송
function askChip(questionText) {
    appendChatMessage('user', questionText);
    processChatQuery(questionText);
}

// 5-4. 입력창 Submit 이벤트
function handleChatSubmit(e) {
    e.preventDefault();
    const inputEl = document.getElementById('chatbot-input');
    const text = inputEl.value.trim();
    if (!text) return;

    inputEl.value = '';
    appendChatMessage('user', text);
    processChatQuery(text);
}

// 5-5. 메시지 화면 렌더링
function appendChatMessage(role, text) {
    const messagesWrap = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `cb-msg ${role}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'cb-msg-bubble';
    bubble.innerHTML = text.replace(/\n/g, '<br>');

    msgDiv.appendChild(bubble);
    messagesWrap.appendChild(msgDiv);
    messagesWrap.scrollTop = messagesWrap.scrollHeight;
    return bubble;
}

// 5-6. 답변 처리 로직 (옵션 A Gemini API 또는 옵션 B 룰베이스)
async function processChatQuery(userQuery) {
    // 1) 옵션 A: Gemini API 키가 등록되어 있는 경우
    if (userGeminiApiKey) {
        const loadingBubble = appendChatMessage('bot', 'AI 도슨트가 생각 중입니다... 💭');
        try {
            const aiAnswer = await fetchGeminiAnswer(userQuery);
            loadingBubble.innerHTML = aiAnswer.replace(/\n/g, '<br>');
        } catch (err) {
            console.error('Gemini API Error:', err);
            loadingBubble.innerHTML = `⚠️ Gemini API 응답 중 오류가 발생했습니다.<br><small style="color:var(--text-muted);">${err.message}</small><br>상단 ⚙️ 설정에서 API 키를 재확인하거나 룰베이스 모드를 이용해주세요.`;
        }
        return;
    }

    // 2) 옵션 B: 룰베이스 시나리오 매칭 (키 없이 100% 안전)
    const lowerQuery = userQuery.toLowerCase();
    const matched = scenarioResponses.find(item => 
        item.keywords.some(k => lowerQuery.includes(k.toLowerCase()))
    );

    const botResponse = matched 
        ? matched.answer 
        : `좋은 질문 감사합니다! 😊<br><br>현재 <strong>[룰베이스 모드]</strong>로 운영 중입니다. 하단 추천 질문 칩(채광 원리, 캔틸레버 구조, 친환경 재료, 연락처)을 클릭하시면 정확한 해설을 확인하실 수 있습니다.<br><br><small style="color:var(--text-muted);">※ 상단 ⚙️ 아이콘에서 Google Gemini API 키를 등록하시면 자유로운 실시간 AI 대화가 활성화됩니다.</small>`;

    // 타이핑 지연 효과 (실제 응답 느낌 부여)
    const bubble = appendChatMessage('bot', '...');
    setTimeout(() => {
        bubble.innerHTML = botResponse;
        const messagesWrap = document.getElementById('chatbot-messages');
        messagesWrap.scrollTop = messagesWrap.scrollHeight;
    }, 350);
}

// 5-7. Google Gemini REST API 호출기 (자동 모델 탐색 및 스마트 폴백 내장)
// 💡 Auto-Context Injection: 학생이 입력한 projectsData 및 프로필 데이터를 AI에게 자동 주입
function buildArchitectureContext() {
    const studentName = document.querySelector('.f-name')?.innerText?.trim() || '건축학도';
    const heroTitle = document.querySelector('.hero-title')?.innerText?.replace(/\n/g, ' ') || '';
    const heroDesc = document.querySelector('.hero-desc')?.innerText?.trim() || '';

    const projectsSummary = projectsData.map((p, idx) => `
[프로젝트 ${idx + 1}: ${p.title}]
- 분야/학기: ${p.category} (${p.year})
- 대지 위치: ${p.location}
- 규모/연면적: ${p.area}
- 구조 및 주재료: ${p.structure}
- 설계 개념(Design Statement): ${p.concept}
`).join('\n');

    const partsSummary = Object.entries(partAnnotations || {}).map(([key, val]) => `
• ${val.title}: ${val.desc}`).join('');

    return {
        studentName,
        text: `
[학생 프로필]
- 작성자: ${studentName}
- 설계 철학 및 소개: ${heroTitle} / ${heroDesc}

[등록된 프로젝트 상세 데이터]
${projectsSummary}

[3D 매싱 공간 조닝 설명]
${partsSummary}
`
    };
}

async function resolveWorkingEndpoint(apiKey) {
    let cached = localStorage.getItem('archi_gemini_endpoint');
    if (cached) return cached;

    // 1) ListModels API를 통해 현재 키가 지원하는 최적 모델(3.5 lite 등) 동적 탐색
    try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (res.ok) {
            const data = await res.json();
            const genModels = (data.models || []).filter(m => 
                m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')
            );
            // 3.5 lite, flash-lite, 2.0-flash 순서로 가볍고 빠른 모델 우선 선택
            const preferred = genModels.find(m => m.name.includes('3.5') && m.name.includes('lite'))
                           || genModels.find(m => m.name.includes('flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash-lite'))
                           || genModels.find(m => m.name.includes('2.0-flash'))
                           || genModels.find(m => m.name.includes('flash'))
                           || genModels[0];
            if (preferred) {
                const endpoint = `https://generativelanguage.googleapis.com/v1beta/${preferred.name}:generateContent`;
                localStorage.setItem('archi_gemini_endpoint', endpoint);
                console.log('[Gemini] Optimal model detected:', preferred.name);
                return endpoint;
            }
        }
    } catch (e) {
        console.warn('[Gemini] ListModels query skipped:', e);
    }

    return "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent";
}

async function fetchGeminiAnswer(prompt) {
    // 💡 학생이 입력한 projectsData를 실시간으로 추출하여 프롬프트 컨텍스트에 자동 결합
    const ctx = buildArchitectureContext();
    const systemInstruction = `
당신은 건축학도 '${ctx.studentName}'의 포트폴리오를 대변하는 친절하고 전문적인 'AI 건축 도슨트'입니다.
다음은 학생이 웹사이트에 직접 등록한 공식 설계 데이터와 프로젝트 정보입니다:

${ctx.text}

[지침]:
1. 방문자의 질문에 대해 위 등록된 프로젝트 데이터 및 3D 매싱 정보를 최우선 근거로 활용하여 전문적이면서도 알기 쉽게 설명하세요.
2. 등록되지 않은 허위 사실을 지어내지 마시고, 데이터에 있는 실제 대지, 구조, 설계 의도(Concept)를 인용하세요.
3. 3~4문장 이내의 친절하고 명확한 한국어로 정중하게(해요체) 답변하세요.
`;

    const requestBody = {
        contents: [
            {
                role: "user",
                parts: [
                    { text: `${systemInstruction}\n\n[방문자 질문]: ${prompt}` }
                ]
            }
        ]
    };

    // 지원 모델 후보군 (Gemini 3.5 Lite / Flash-Lite / 2.0 Flash 계열 우선 순회)
    const candidates = [
        localStorage.getItem('archi_gemini_endpoint'),
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent",
        "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent"
    ].filter(Boolean);

    const uniqueCandidates = [...new Set(candidates)];
    let lastError = null;

    for (const baseEndpoint of uniqueCandidates) {
        try {
            const url = `${baseEndpoint}?key=${userGeminiApiKey}`;
            const res = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(requestBody)
            });

            if (res.ok) {
                const data = await res.json();
                if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                    localStorage.setItem('archi_gemini_endpoint', baseEndpoint);
                    return data.candidates[0].content.parts[0].text;
                }
            } else {
                const errJson = await res.json().catch(() => ({}));
                lastError = new Error(errJson.error?.message || `HTTP ${res.status}`);
                // 404(모델 미지원) 또는 지원 중단된 구버전 모델일 경우 다음 최신 모델 시도
                if (res.status === 404 || errJson.error?.message?.includes('not found') || errJson.error?.message?.includes('not supported')) {
                    continue;
                } else {
                    throw lastError;
                }
            }
        } catch (err) {
            lastError = err;
            if (err.message?.includes('not found') || err.message?.includes('not supported') || err.message?.includes('404')) {
                continue;
            }
            throw err;
        }
    }

    throw lastError || new Error("지원되는 Gemini 모델을 찾을 수 없습니다.");
}

// 5-8. API 설정 오버레이 제어
function openChatConfig() {
    document.getElementById('cfg-gemini-key').value = userGeminiApiKey;
    document.getElementById('cb-config-overlay').classList.add('show');
}

function closeChatConfig() {
    document.getElementById('cb-config-overlay').classList.remove('show');
}

async function saveApiKey() {
    const key = document.getElementById('cfg-gemini-key').value.trim();
    if (!key) {
        alert('API Key를 입력해주세요. 키가 없으시면 [룰베이스 모드로 초기화]를 선택하세요.');
        return;
    }
    userGeminiApiKey = key;
    localStorage.setItem('archi_gemini_key', key);
    localStorage.removeItem('archi_gemini_endpoint');
    
    // 키 유효성 및 최적 모델 사전 검색
    await resolveWorkingEndpoint(key);
    
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '✨ <strong>Gemini AI 연동 완료!</strong><br>이제 자유롭게 무엇이든 질문해 보세요. 포트폴리오 도슨트가 실시간으로 분석하여 답해드립니다.');
}

function resetToRuleMode() {
    userGeminiApiKey = '';
    localStorage.removeItem('archi_gemini_key');
    localStorage.removeItem('archi_gemini_endpoint');
    document.getElementById('cfg-gemini-key').value = '';
    updateModeBadge();
    closeChatConfig();
    appendChatMessage('bot', '🔄 <strong>룰베이스 모드로 전환되었습니다.</strong><br>API 키 없이도 주요 추천 질문 칩에 대한 사전 검증된 설계 해설을 언제든 확인하실 수 있습니다.');
}

function updateModeBadge() {
    const badge = document.getElementById('cb-mode-badge');
    if (!badge) return;
    if (userGeminiApiKey) {
        badge.className = 'cb-status ai-mode';
        badge.innerText = '✨ Gemini AI 모드';
    } else {
        badge.className = 'cb-status rule-mode';
        badge.innerText = '🟢 룰베이스 모드';
    }
}

// Init everything once DOM is ready
window.addEventListener('DOMContentLoaded', () => {
    initThreeViewer();
    switchBriefing('concept');
    updateModeBadge();
});
