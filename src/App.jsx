import { useCallback, useEffect, useState } from 'react'
import { HUD_THEMES } from './data/portfolioData'
import { audioEngine } from './audio/audioEngine'
import HologramCanvas from './components/HologramCanvas'
import BootSequence from './components/BootSequence'
import HudChrome, { STAGES } from './components/HudChrome'
import NodeInspectorModal from './components/NodeInspectorModal'
import ProjectInspectorModal from './components/ProjectInspectorModal'
import CommandHudModal from './components/CommandHudModal'
import ResumeModal from './components/ResumeModal'
import CertificateModal from './components/CertificateModal'
import MouseAura from './components/MouseAura'
import LiveDemoLab from './components/LiveDemoLab'
import {
  ArchitectureSection,
  ConstellationHudSection,
  CoreHeroSection,
  DeploymentsSection,
  UplinkSection,
} from './components/PortfolioSections'

export default function App() {
  const [booted, setBooted] = useState(false)
  const [themeId, setThemeId] = useState('cyan')
  const [activeStage, setActiveStage] = useState('showcase')
  const [activeCluster, setActiveCluster] = useState('ALL')
  const [selectedNodeId, setSelectedNodeId] = useState(null)
  const [hoveredNodeId, setHoveredNodeId] = useState(null)
  const [inspectedProjectId, setInspectedProjectId] = useState(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [selectedCert, setSelectedCert] = useState(null)
  const [ambientOn, setAmbientOn] = useState(false)
  const [pulseTrigger, setPulseTrigger] = useState(0)
  const [labActivity, setLabActivity] = useState(false)
  const [floatingLabels, setFloatingLabels] = useState([])
  const [telemetry, setTelemetry] = useState({
    fps: 60,
    wx: '0.00',
    wy: '0.00',
    wz: '0.00',
  })
  const [reticle, setReticle] = useState(null)

  useEffect(() => {
    const theme = HUD_THEMES[themeId] || HUD_THEMES.cyan
    const root = document.documentElement
    root.style.setProperty('--hud-primary', theme.primary)
    root.style.setProperty('--hud-secondary', theme.secondary)
    root.style.setProperty('--hud-accent', theme.accent)
    root.style.setProperty('--hud-rgb', theme.rgb)
    root.style.setProperty('--hud-sec-rgb', theme.secRgb)
  }, [themeId])

  const handleSelectStage = useCallback((stageId) => {
    setActiveStage(stageId)
    setPulseTrigger((c) => c + 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Keyboard shortcuts: Cmd/Ctrl+K, Space Pulse, Left/Right Stage Switch, 1-5 Direct Jump
  useEffect(() => {
    const onKeyDown = (e) => {
      const inField = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        audioEngine.playClick()
        setCommandOpen((prev) => !prev)
      } else if (e.code === 'Space' && !commandOpen && !inField) {
        e.preventDefault()
        audioEngine.playPulse()
        setPulseTrigger((c) => c + 1)
      } else if (!inField && !commandOpen && !inspectedProjectId && !resumeOpen && !selectedCert) {
        if (e.key === 'ArrowRight') {
          const idx = STAGES.findIndex((s) => s.id === activeStage)
          handleSelectStage(STAGES[(idx + 1) % STAGES.length].id)
        } else if (e.key === 'ArrowLeft') {
          const idx = STAGES.findIndex((s) => s.id === activeStage)
          handleSelectStage(STAGES[(idx - 1 + STAGES.length) % STAGES.length].id)
        } else if (['1', '2', '3', '4', '5'].includes(e.key)) {
          handleSelectStage(STAGES[Number(e.key) - 1].id)
        }
      }

      if (e.key === 'Escape') {
        setCommandOpen(false)
        setInspectedProjectId(null)
        setSelectedNodeId(null)
        setResumeOpen(false)
        setSelectedCert(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [commandOpen, inspectedProjectId, resumeOpen, selectedCert, activeStage, handleSelectStage])

  const handleToggleAmbient = useCallback(() => {
    const next = audioEngine.toggleAmbient()
    setAmbientOn(next)
    return next
  }, [])

  const handleTriggerPulse = useCallback(() => {
    setPulseTrigger((c) => c + 1)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100">
      <MouseAura />
      <HologramCanvas
        themeId={themeId}
        activeStage={activeStage}
        activeCluster={activeCluster}
        selectedNodeId={selectedNodeId}
        pulseTrigger={pulseTrigger}
        activityActive={labActivity || Boolean(hoveredNodeId)}
        onSelectNode={(id) => setSelectedNodeId(id)}
        onHoverNode={(id) => setHoveredNodeId(id)}
        onTelemetryUpdate={setTelemetry}
        onReticleUpdate={setReticle}
        onFloatingLabelsUpdate={setFloatingLabels}
      />

      {!booted && (
        <BootSequence
          onComplete={(withAudio) => {
            setAmbientOn(withAudio)
            setBooted(true)
            setPulseTrigger((c) => c + 1)
          }}
        />
      )}

      <HudChrome
        activeStage={activeStage}
        onSelectStage={handleSelectStage}
        themeId={themeId}
        onChangeTheme={setThemeId}
        ambientOn={ambientOn}
        onToggleAmbient={handleToggleAmbient}
        onTriggerPulse={handleTriggerPulse}
        onOpenCommand={() => setCommandOpen(true)}
        telemetry={telemetry}
        reticle={reticle}
        floatingLabels={floatingLabels}
        onSelectFloatingNode={(id) => setSelectedNodeId(id)}
      />

      {/* Spatial Cockpit Active Stage */}
      <main className={`relative z-20 ${resumeOpen ? 'print:hidden' : ''}`}>
        {activeStage === 'showcase' && (
          <CoreHeroSection
            onNavigate={handleSelectStage}
            onOpenCommand={() => setCommandOpen(true)}
            onTriggerPulse={handleTriggerPulse}
            onOpenResume={() => setResumeOpen(true)}
          />
        )}

        {activeStage === 'lab' && (
          <LiveDemoLab
            onActivityChange={setLabActivity}
            onInspectProject={(pid) => setInspectedProjectId(pid)}
          />
        )}

        {activeStage === 'universe' && (
          <ConstellationHudSection
            activeCluster={activeCluster}
            onSelectCluster={setActiveCluster}
            selectedNodeId={selectedNodeId}
            onSelectNode={(id) => setSelectedNodeId(id)}
          />
        )}

        {activeStage === 'archive' && (
          <>
            <DeploymentsSection
              onInspectProject={(pid) => setInspectedProjectId(pid)}
            />
            <ArchitectureSection
              onOpenCertificate={(cert) => setSelectedCert(cert)}
            />
          </>
        )}

        {activeStage === 'connect' && (
          <UplinkSection
            themeId={themeId}
            onChangeTheme={setThemeId}
          />
        )}
      </main>

      <NodeInspectorModal
        nodeId={selectedNodeId}
        onClose={() => setSelectedNodeId(null)}
        onInspectProject={(pid) => {
          setSelectedNodeId(null)
          setInspectedProjectId(pid)
        }}
      />

      <ProjectInspectorModal
        projectId={inspectedProjectId}
        onClose={() => setInspectedProjectId(null)}
      />

      <CommandHudModal
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleSelectStage}
        onChangeTheme={setThemeId}
        onTriggerPulse={handleTriggerPulse}
        onToggleAmbient={handleToggleAmbient}
        onInspectProject={(pid) => setInspectedProjectId(pid)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </div>
  )
}
