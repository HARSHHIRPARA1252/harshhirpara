import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'
import { CONSTELLATION_NODES, CONSTELLATION_EDGES, HUD_THEMES } from '../data/portfolioData'
import { audioEngine } from '../audio/audioEngine'

const CORE_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uPulse;
  uniform float uExcite;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisp;

  float gyroid(vec3 p) {
    return dot(sin(p), cos(p.yzx));
  }

  void main() {
    vec3 p = position;
    float wave1 = gyroid(p * 2.0 + vec3(uTime * 0.75, -uTime * 0.5, uTime * 0.35));
    float wave2 = gyroid(p * 4.1 - vec3(uTime * 0.95, uTime * 0.7, -uTime * 0.5)) * 0.45;
    float ripple = sin(length(p.xy) * 6.5 - uTime * 8.0) * uPulse * 0.42;
    float disp = (wave1 * 0.14 + wave2 * 0.08) * (1.0 + uExcite * 0.95) + ripple;

    vec3 displaced = position + normal * disp;
    vDisp = disp;
    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const CORE_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorCore;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisp;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.1);

    float scan = sin(vWorldPos.y * 24.0 - uTime * 4.5) * 0.5 + 0.5;
    float fineScan = sin(vWorldPos.y * 70.0 + uTime * 10.0) * 0.5 + 0.5;
    float energy = smoothstep(-0.18, 0.28, vDisp);

    vec3 baseCol = mix(uColorB * 0.32, uColorA * 0.82, energy);
    vec3 rimCol = mix(uColorA * 0.9, uColorCore * 1.0, fresnel);
    vec3 col = mix(baseCol, rimCol, fresnel * 0.78 + 0.15);

    col += uColorCore * pow(scan, 4.0) * 0.2;
    col += uColorA * fineScan * 0.06;
    col += uColorCore * uPulse * 0.45;

    float alpha = clamp(0.18 + fresnel * 0.54 + energy * 0.16 + uPulse * 0.18, 0.12, 0.78);
    gl_FragColor = vec4(col, alpha);
  }
`

const MORPH_VERTEX_SHADER = `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPulse;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 1.1 + aPhase) * 0.07;
    pos.x += cos(uTime * 0.9 + aPhase * 1.2) * 0.06;
    pos *= (1.0 + uPulse * 0.14);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aScale * (92.0 / -mvPosition.z);
    vAlpha = 0.26 + 0.36 * (sin(uTime * 2.2 + aPhase) * 0.5 + 0.5);
    vPhase = aPhase;
    gl_Position = projectionMatrix * mvPosition;
  }
`

const MORPH_FRAGMENT_SHADER = `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;
    float glow = pow(1.0 - dist * 2.0, 2.4);
    vec3 col = mix(uColorB * 0.8, uColorA * 0.95, fract(vPhase * 0.37));
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`

function buildMorphTargets(count) {
  const torusKnot = new Float32Array(count * 3)
  const waveGrid = new Float32Array(count * 3)
  const galaxy = new Float32Array(count * 3)
  const helix = new Float32Array(count * 3)
  const vortex = new Float32Array(count * 3)

  const gridSide = Math.ceil(Math.sqrt(count))

  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2 * 3
    const spread = ((i % 13) - 6) * 0.055

    // 1. Quantum Torus-Knot Reactor (Showcase)
    const p = 2
    const q = 3
    const r = 2.9 + Math.cos(q * t) * 0.85
    torusKnot[i * 3] = r * Math.cos(p * t) + spread
    torusKnot[i * 3 + 1] = r * Math.sin(p * t) + spread
    torusKnot[i * 3 + 2] = Math.sin(q * t) * 1.45 + spread

    // 2. 3D Undulating Matrix Wave Grid (Live Lab)
    const gx = (i % gridSide) / gridSide - 0.5
    const gz = Math.floor(i / gridSide) / gridSide - 0.5
    waveGrid[i * 3] = gx * 14.0
    waveGrid[i * 3 + 1] = Math.sin(gx * 10.0) * Math.cos(gz * 10.0) * 0.9 - 1.9
    waveGrid[i * 3 + 2] = gz * 10.0

    // 3. Expanded Galactic Cloud (3D Universe)
    const rad = 4.2 + (i % 29) * 0.25
    const theta = i * 2.39996
    const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
    galaxy[i * 3] = rad * Math.sin(phi) * Math.cos(theta)
    galaxy[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta) * 0.72
    galaxy[i * 3 + 2] = rad * Math.cos(phi)

    // 4. Dual-Helix Architectural Lattice (Projects & Log)
    const strand = i % 2 === 0 ? 0 : Math.PI
    const hy = ((i / count) - 0.5) * 8.5
    const hAngle = hy * 1.55 + strand
    helix[i * 3] = Math.cos(hAngle) * 2.7 + spread
    helix[i * 3 + 1] = hy
    helix[i * 3 + 2] = Math.sin(hAngle) * 2.7 + spread

    // 5. Converging Portal Vortex (Connect)
    const vr = 1.6 + (i / count) * 5.2
    const va = (i / count) * Math.PI * 16
    vortex[i * 3] = Math.cos(va) * vr
    vortex[i * 3 + 1] = Math.sin(va) * vr * 0.7
    vortex[i * 3 + 2] = ((i / count) - 0.5) * -6.5
  }

  return {
    showcase: torusKnot,
    lab: waveGrid,
    universe: galaxy,
    archive: helix,
    connect: vortex,
  }
}

export default function HologramCanvas({
  themeId = 'cyan',
  activeStage = 'showcase',
  activeCluster = 'ALL',
  selectedNodeId = null,
  pulseTrigger = 0,
  activityActive = false,
  onSelectNode,
  onHoverNode,
  onTelemetryUpdate,
  onReticleUpdate,
  onFloatingLabelsUpdate,
}) {
  const mountRef = useRef(null)
  const stateRef = useRef({
    themeId,
    activeStage,
    activeCluster,
    selectedNodeId,
    activityActive,
    pulseStrength: 0,
  })

  useEffect(() => {
    stateRef.current.themeId = themeId
    stateRef.current.activeStage = activeStage
    stateRef.current.activeCluster = activeCluster
    stateRef.current.selectedNodeId = selectedNodeId
    stateRef.current.activityActive = activityActive
  }, [themeId, activeStage, activeCluster, selectedNodeId, activityActive])

  useEffect(() => {
    if (pulseTrigger > 0) {
      stateRef.current.pulseStrength = 1.0
    }
  }, [pulseTrigger])

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x02050d, 1)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.92
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x02050d)
    scene.fog = new THREE.FogExp2(0x02050d, 0.032)

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 140)
    camera.position.set(0, 0.3, 10.2)

    // Controlled HDR Bloom Post-Processing Pipeline
    let composer = null
    let bloomPass = null
    try {
      composer = new EffectComposer(renderer)
      composer.addPass(new RenderPass(scene, camera))
      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        0.26,
        0.34,
        0.62
      )
      composer.addPass(bloomPass)
      composer.addPass(new OutputPass())
    } catch {
      composer = null
    }

    const initialTheme = HUD_THEMES[stateRef.current.themeId] || HUD_THEMES.cyan

    const constellationGroup = new THREE.Group()
    scene.add(constellationGroup)

    // 1. Central Neural Shader Core
    const coreUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uExcite: { value: 0 },
      uColorA: { value: new THREE.Color(...initialTheme.shaderA) },
      uColorB: { value: new THREE.Color(...initialTheme.shaderB) },
      uColorCore: { value: new THREE.Color(...initialTheme.shaderCore) },
    }

    const coreGeo = new THREE.IcosahedronGeometry(1.45, 5)
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: coreUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    constellationGroup.add(coreMesh)

    // 2. Geodesic Wireframe Cage + Inner Plasma Core
    const innerGeo = new THREE.OctahedronGeometry(0.75, 2)
    const innerMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialTheme.accent),
      wireframe: true,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    constellationGroup.add(innerMesh)

    const cageGeo = new THREE.IcosahedronGeometry(1.94, 2)
    const cageMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(initialTheme.primary),
      wireframe: true,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    })
    const cageMesh = new THREE.Mesh(cageGeo, cageMat)
    constellationGroup.add(cageMesh)

    // 3. Gyroscopic Rings
    const rings = []
    const ringConfigs = [
      { radius: 2.55, tube: 0.015, tiltX: Math.PI * 0.38, tiltY: 0.25, speed: 0.24 },
      { radius: 3.15, tube: 0.012, tiltX: -Math.PI * 0.28, tiltY: -0.42, speed: -0.18 },
      { radius: 3.9, tube: 0.01, tiltX: Math.PI * 0.48, tiltY: 0.65, speed: 0.13 },
    ]
    ringConfigs.forEach((cfg, idx) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 120)
      const rMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(idx % 2 === 0 ? initialTheme.primary : initialTheme.secondary),
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
      })
      const rMesh = new THREE.Mesh(rGeo, rMat)
      rMesh.rotation.set(cfg.tiltX, cfg.tiltY, 0)
      constellationGroup.add(rMesh)
      rings.push({ mesh: rMesh, mat: rMat, speed: cfg.speed })
    })

    // 4. Interactive Constellation Nodes
    const nodeMap = new Map()
    const nodePickables = []
    const sphereGeo = new THREE.OctahedronGeometry(0.16, 2)
    const haloGeo = new THREE.RingGeometry(0.24, 0.3, 28)

    CONSTELLATION_NODES.forEach((node) => {
      const group = new THREE.Group()
      group.position.set(...node.position)

      const isProject = node.cluster === 'PROJECTS'
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(isProject ? initialTheme.accent : initialTheme.primary),
        transparent: true,
        opacity: 0.96,
      })
      const mesh = new THREE.Mesh(sphereGeo, mat)
      if (isProject) mesh.scale.setScalar(1.42)
      mesh.userData = { nodeId: node.id }

      const haloMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(initialTheme.secondary),
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
        blending: THREE.AdditiveBlending,
      })
      const halo = new THREE.Mesh(haloGeo, haloMat)

      group.add(mesh)
      group.add(halo)
      constellationGroup.add(group)

      nodePickables.push(mesh)
      nodeMap.set(node.id, {
        data: node,
        group,
        mesh,
        mat,
        halo,
        haloMat,
        basePos: new THREE.Vector3(...node.position),
      })
    })

    // 5. Synaptic Connection Filaments + Traveling Energy Packets
    const edgeObjects = []
    const packetData = []
    CONSTELLATION_EDGES.forEach(([aId, bId], idx) => {
      const a = nodeMap.get(aId)
      const b = nodeMap.get(bId)
      if (!a || !b) return
      const pts = [a.basePos.clone(), b.basePos.clone()]
      const geo = new THREE.BufferGeometry().setFromPoints(pts)
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(initialTheme.primary),
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
      })
      const line = new THREE.Line(geo, mat)
      constellationGroup.add(line)
      edgeObjects.push({ aId, bId, line, mat })
      packetData.push({
        start: a.basePos,
        end: b.basePos,
        speed: 0.35 + (idx % 5) * 0.1,
        offset: idx * 0.17,
      })
    })

    CONSTELLATION_NODES.filter((n) => n.cluster === 'PROJECTS').forEach((n, idx) => {
      const start = new THREE.Vector3(0, 0, 0)
      const end = new THREE.Vector3(...n.position)
      const geo = new THREE.BufferGeometry().setFromPoints([start, end])
      const mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(initialTheme.secondary),
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
      })
      const line = new THREE.Line(geo, mat)
      constellationGroup.add(line)
      edgeObjects.push({ aId: 'CORE', bId: n.id, line, mat })
      packetData.push({
        start,
        end,
        speed: 0.55 + idx * 0.08,
        offset: idx * 0.23,
      })
    })

    // Traveling Synaptic Pulse Particles
    const packetPositions = new Float32Array(packetData.length * 3)
    const packetGeo = new THREE.BufferGeometry()
    packetGeo.setAttribute('position', new THREE.BufferAttribute(packetPositions, 3))
    const packetMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.14,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const packetPoints = new THREE.Points(packetGeo, packetMat)
    constellationGroup.add(packetPoints)

    // 6. 2,200 Morphing 3D Formation Particles
    const morphCount = 2200
    const morphTargets = buildMorphTargets(morphCount)
    const morphPositions = new Float32Array(morphTargets.showcase)
    const morphScales = new Float32Array(morphCount)
    const morphPhases = new Float32Array(morphCount)

    for (let i = 0; i < morphCount; i++) {
      morphScales[i] = 0.8 + (i % 5) * 0.45
      morphPhases[i] = (i * 0.618) % (Math.PI * 2)
    }

    const morphGeo = new THREE.BufferGeometry()
    morphGeo.setAttribute('position', new THREE.BufferAttribute(morphPositions, 3))
    morphGeo.setAttribute('aScale', new THREE.BufferAttribute(morphScales, 1))
    morphGeo.setAttribute('aPhase', new THREE.BufferAttribute(morphPhases, 1))

    const morphUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uColorA: { value: new THREE.Color(...initialTheme.shaderA) },
      uColorB: { value: new THREE.Color(...initialTheme.shaderB) },
    }

    const morphMat = new THREE.ShaderMaterial({
      vertexShader: MORPH_VERTEX_SHADER,
      fragmentShader: MORPH_FRAGMENT_SHADER,
      uniforms: morphUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const morphCloud = new THREE.Points(morphGeo, morphMat)
    scene.add(morphCloud)

    // Pointer, Raycaster & Orbit Inertia
    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2(99, 99)
    let isDragging = false
    let dragMoved = false
    let prevX = 0
    let prevY = 0
    let rotVelX = 0
    let rotVelY = 0
    let manualRotX = 0.12
    let manualRotY = 0
    let lastHoveredId = null

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1
      pointer.set(nx, ny)

      if (isDragging) {
        const dx = e.clientX - prevX
        const dy = e.clientY - prevY
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) dragMoved = true
        rotVelY = dx * 0.0055
        rotVelX = dy * 0.0045
        manualRotY += rotVelY
        manualRotX = THREE.MathUtils.clamp(manualRotX + rotVelX, -0.95, 0.95)
        prevX = e.clientX
        prevY = e.clientY
      }
    }

    const onPointerDown = (e) => {
      const tag = e.target?.tagName
      if (['INPUT', 'TEXTAREA', 'BUTTON', 'A', 'SELECT', 'LABEL'].includes(tag)) return
      isDragging = true
      dragMoved = false
      prevX = e.clientX
      prevY = e.clientY
    }

    const onPointerUp = () => {
      if (isDragging && !dragMoved && lastHoveredId) {
        audioEngine.playLock()
        onSelectNode?.(lastHoveredId)
      }
      isDragging = false
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })

    const onResize = () => {
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      composer?.setSize(w, h)
      bloomPass?.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let animId = 0
    let frameCount = 0
    let fpsTimer = 0
    let currentFps = 60
    const tempVec = new THREE.Vector3()
    const lookAtCurrent = new THREE.Vector3(0, 0, 0)
    const lookAtTarget = new THREE.Vector3(0, 0, 0)
    const nodeWorldVec = new THREE.Vector3()

    const animate = () => {
      animId = requestAnimationFrame(animate)
      const dt = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.getElapsedTime()

      frameCount++
      fpsTimer += dt
      if (fpsTimer >= 0.45) {
        currentFps = Math.round(frameCount / fpsTimer)
        frameCount = 0
        fpsTimer = 0
        onTelemetryUpdate?.({
          fps: currentFps,
          wx: (pointer.x * 4.2).toFixed(2),
          wy: (pointer.y * 2.8).toFixed(2),
          wz: (constellationGroup.rotation.y % (Math.PI * 2)).toFixed(2),
        })
      }

      const tCfg = HUD_THEMES[stateRef.current.themeId] || HUD_THEMES.cyan
      coreUniforms.uColorA.value.lerp(new THREE.Color(...tCfg.shaderA), 0.08)
      coreUniforms.uColorB.value.lerp(new THREE.Color(...tCfg.shaderB), 0.08)
      coreUniforms.uColorCore.value.lerp(new THREE.Color(...tCfg.shaderCore), 0.08)
      morphUniforms.uColorA.value.copy(coreUniforms.uColorA.value)
      morphUniforms.uColorB.value.copy(coreUniforms.uColorB.value)
      cageMat.color.lerp(new THREE.Color(tCfg.primary), 0.08)
      innerMat.color.lerp(new THREE.Color(tCfg.accent), 0.08)

      stateRef.current.pulseStrength *= 0.93
      if (stateRef.current.pulseStrength < 0.005) stateRef.current.pulseStrength = 0

      coreUniforms.uTime.value = elapsed
      coreUniforms.uPulse.value = stateRef.current.pulseStrength
      morphUniforms.uTime.value = elapsed
      morphUniforms.uPulse.value = stateRef.current.pulseStrength

      if (bloomPass) {
        bloomPass.strength = 0.24 + stateRef.current.pulseStrength * 0.32 + (stateRef.current.activityActive ? 0.12 : 0)
      }

      const targetExcite = stateRef.current.activityActive
        ? 1.0
        : lastHoveredId
          ? 0.85
          : stateRef.current.activeStage === 'universe'
            ? 0.45
            : 0.16
      coreUniforms.uExcite.value = THREE.MathUtils.lerp(coreUniforms.uExcite.value, targetExcite, 0.08)

      // Smoothly morph the 2,200 3D formation particles toward current stage geometry
      const targetArr = morphTargets[stateRef.current.activeStage] || morphTargets.showcase
      const posAttr = morphGeo.attributes.position
      const arr = posAttr.array
      for (let i = 0; i < arr.length; i++) {
        arr[i] += (targetArr[i] - arr[i]) * 0.06
      }
      posAttr.needsUpdate = true
      morphCloud.rotation.y = elapsed * (stateRef.current.activeStage === 'lab' ? 0.04 : 0.09)

      // Update traveling synaptic light packets along constellation edges
      const pArr = packetGeo.attributes.position.array
      for (let i = 0; i < packetData.length; i++) {
        const pd = packetData[i]
        const frac = (elapsed * pd.speed + pd.offset) % 1
        pArr[i * 3] = THREE.MathUtils.lerp(pd.start.x, pd.end.x, frac)
        pArr[i * 3 + 1] = THREE.MathUtils.lerp(pd.start.y, pd.end.y, frac)
        pArr[i * 3 + 2] = THREE.MathUtils.lerp(pd.start.z, pd.end.z, frac)
      }
      packetGeo.attributes.position.needsUpdate = true

      // Stage-based 3D Camera Choreography
      let targetCamX = pointer.x * 0.45
      let targetCamY = pointer.y * 0.3 + 0.12
      let targetCamZ = 10.2
      let targetGroupX = 0
      let targetGroupY = 0

      switch (stateRef.current.activeStage) {
        case 'showcase':
          targetGroupX = 2.65
          targetCamZ = 9.4
          break
        case 'lab':
          targetGroupX = 0
          targetCamZ = 14.5
          targetGroupY = -0.35
          break
        case 'universe':
          targetGroupX = 0
          targetCamZ = stateRef.current.selectedNodeId ? 7.3 : 8.4
          break
        case 'archive':
          targetGroupX = -2.4
          targetCamZ = 10.8
          break
        case 'connect':
          targetGroupX = 0
          targetCamZ = 10.0
          break
        default:
          break
      }

      if ((container.clientWidth || window.innerWidth) < 1024) {
        targetGroupX = 0
      }

      const selectedId = stateRef.current.selectedNodeId
      if (stateRef.current.activeStage === 'universe' && selectedId && nodeMap.has(selectedId)) {
        nodeMap.get(selectedId).group.getWorldPosition(nodeWorldVec)
        lookAtTarget.copy(nodeWorldVec).multiplyScalar(0.35)
      } else {
        lookAtTarget.set(0, 0, 0)
      }
      lookAtCurrent.lerp(lookAtTarget, 0.06)

      camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.05)
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.05)
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.05)
      camera.lookAt(lookAtCurrent)

      constellationGroup.position.x = THREE.MathUtils.lerp(constellationGroup.position.x, targetGroupX, 0.05)
      constellationGroup.position.y = THREE.MathUtils.lerp(constellationGroup.position.y, targetGroupY, 0.05)

      if (!isDragging) {
        manualRotY += (stateRef.current.activityActive ? 0.0055 : 0.0022) + rotVelY
        manualRotX = THREE.MathUtils.clamp(manualRotX + rotVelX, -0.95, 0.95)
        rotVelX *= 0.92
        rotVelY *= 0.92
      }
      constellationGroup.rotation.y = THREE.MathUtils.lerp(constellationGroup.rotation.y, manualRotY, 0.12)
      constellationGroup.rotation.x = THREE.MathUtils.lerp(constellationGroup.rotation.x, manualRotX, 0.12)

      cageMesh.rotation.y = -elapsed * 0.2
      cageMesh.rotation.z = elapsed * 0.12
      innerMesh.rotation.x = elapsed * 0.5
      innerMesh.rotation.y = elapsed * 0.35

      rings.forEach((r, idx) => {
        r.mesh.rotation.z += r.speed * dt * (stateRef.current.activityActive ? 2.2 : 1.0)
        r.mat.color.lerp(new THREE.Color(idx % 2 === 0 ? tCfg.primary : tCfg.secondary), 0.08)
      })

      raycaster.setFromCamera(pointer, camera)
      const intersects = raycaster.intersectObjects(nodePickables, false)
      const hitId = intersects.length > 0 ? intersects[0].object.userData.nodeId : null

      if (hitId !== lastHoveredId) {
        lastHoveredId = hitId
        if (hitId) audioEngine.playHover()
        onHoverNode?.(hitId)
        document.body.style.cursor = hitId ? 'pointer' : 'auto'
      }

      const activeCluster = stateRef.current.activeCluster
      const floatingProjectLabels = []
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight

      nodeMap.forEach((entry, id) => {
        const matchesCluster = activeCluster === 'ALL' || entry.data.cluster === activeCluster
        const isHot = id === hitId || id === selectedId
        const targetScale = isHot ? 1.85 : matchesCluster ? (entry.data.cluster === 'PROJECTS' ? 1.42 : 1.0) : 0.45
        const targetOpacity = isHot ? 1.0 : matchesCluster ? 0.95 : 0.16

        entry.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12)
        entry.mat.opacity = THREE.MathUtils.lerp(entry.mat.opacity, targetOpacity, 0.12)
        entry.mat.color.lerp(
          new THREE.Color(isHot ? '#ffffff' : entry.data.cluster === 'PROJECTS' ? tCfg.accent : tCfg.primary),
          0.12
        )

        entry.halo.lookAt(camera.position)
        const haloScale = isHot ? 1.9 + Math.sin(elapsed * 6) * 0.18 : matchesCluster ? 1.0 : 0.4
        entry.halo.scale.setScalar(haloScale)
        entry.haloMat.opacity = isHot ? 0.92 : matchesCluster ? 0.42 : 0.06
        entry.haloMat.color.lerp(new THREE.Color(tCfg.secondary), 0.12)

        entry.group.position.y = entry.basePos.y + Math.sin(elapsed * 1.4 + entry.basePos.x) * 0.09

        if (stateRef.current.activeStage === 'universe' && entry.data.cluster === 'PROJECTS' && matchesCluster) {
          entry.group.getWorldPosition(tempVec)
          tempVec.project(camera)
          if (tempVec.z < 1) {
            floatingProjectLabels.push({
              id,
              label: entry.data.label,
              metric: entry.data.metric,
              x: (tempVec.x * 0.5 + 0.5) * w,
              y: (-(tempVec.y * 0.5) + 0.5) * h,
              isSelected: id === selectedId,
            })
          }
        }
      })

      onFloatingLabelsUpdate?.(floatingProjectLabels)

      edgeObjects.forEach((edge, i) => {
        const connectedToHot =
          (hitId && (edge.aId === hitId || edge.bId === hitId)) ||
          (selectedId && (edge.aId === selectedId || edge.bId === selectedId))
        const pulseWave = 0.16 + 0.1 * Math.sin(elapsed * 2.2 + i * 0.7)
        const targetOp = connectedToHot ? 0.9 : activeCluster === 'ALL' ? pulseWave : 0.08
        edge.mat.opacity = THREE.MathUtils.lerp(edge.mat.opacity, targetOp, 0.12)
        edge.mat.color.lerp(new THREE.Color(connectedToHot ? tCfg.accent : tCfg.primary), 0.1)
      })

      const focusId = hitId || (stateRef.current.activeStage === 'universe' ? selectedId : null)
      if (focusId && nodeMap.has(focusId)) {
        const targetEntry = nodeMap.get(focusId)
        targetEntry.group.getWorldPosition(tempVec)
        tempVec.project(camera)
        onReticleUpdate?.({
          id: focusId,
          label: targetEntry.data.label,
          metric: targetEntry.data.metric,
          x: (tempVec.x * 0.5 + 0.5) * w,
          y: (-(tempVec.y * 0.5) + 0.5) * h,
          visible: tempVec.z < 1,
          isSelected: focusId === selectedId,
        })
      } else {
        onReticleUpdate?.(null)
      }

      if (composer) {
        composer.render()
      } else {
        renderer.render(scene, camera)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('resize', onResize)
      document.body.style.cursor = 'auto'
      coreGeo.dispose()
      coreMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      cageGeo.dispose()
      cageMat.dispose()
      sphereGeo.dispose()
      haloGeo.dispose()
      packetGeo.dispose()
      packetMat.dispose()
      morphGeo.dispose()
      morphMat.dispose()
      composer?.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none print:hidden"
      aria-hidden="true"
    />
  )
}
