import { useCallback, useEffect, useState } from 'react'
import { HUD_THEMES } from './data/portfolioData'
import { audioEngine } from './audio/audioEngine'
import HologramCanvas from './components/HologramCanvas'
import BootSequence from './components/BootSequence'
import HudChrome from './components/HudChrome'
import NodeInspectorModal from './components/NodeInspectorModal'
import ProjectInspectorModal from './components/ProjectInspectorModal'
import CommandHudModal from './components/CommandHudModal'
import ResumeModal from './components/ResumeModal'
import MouseAura from './components/MouseAura'
import {
  ArchitectureSection,
  ConstellationHudSection,
  CoreHeroSection,
  DeploymentsSection,
  UplinkSection,
} from './components/PortfolioSections'

const SECTION_IDS = ['core', 'constellation', 'deployments', 'architecture', 'uplink']

export default function App() {
  const [booted, setBooted] = useState(false)
  const [themeId, setThemeId] = useState('cyan')
  const [activeSection, setActiveSection] = useState('core')
  const [activeCluster, setActiveCluster] = useState('ALL')
  const [selectedNodeId, setSelectedNodeId] = useState(null)
  const [hoveredNodeId, setHoveredNodeId] = useState(null)
  const [inspectedProjectId, setInspectedProjectId] = useState(null)
  const [commandOpen, setCommandOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [ambientOn, setAmbientOn] = useState(false)
  const [pulseTrigger, setPulseTrigger] = useState(0)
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

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.42 }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [booted])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        audioEngine.playClick()
        setCommandOpen((prev) => !prev)
      } else if (
        e.code === 'Space' &&
        !commandOpen &&
        !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)
      ) {
        e.preventDefault()
        audioEngine.playPulse()
        setPulseTrigger((c) => c + 1)
      } else if (e.key === 'Escape') {
        setCommandOpen(false)
        setInspectedProjectId(null)
        setSelectedNodeId(null)
        setResumeOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [commandOpen])

  const handleNavigate = useCallback((sectionId) => {
    setActiveSection(sectionId)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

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
        activeSection={activeSection}
        activeCluster={activeCluster}
        selectedNodeId={selectedNodeId}
        pulseTrigger={pulseTrigger}
        interactiveMode={activeSection === 'constellation' || Boolean(hoveredNodeId)}
        onSelectNode={(id) => setSelectedNodeId(id)}
        onHoverNode={(id) => setHoveredNodeId(id)}
        onTelemetryUpdate={setTelemetry}
        onReticleUpdate={setReticle}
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
        activeSection={activeSection}
        onNavigate={handleNavigate}
        themeId={themeId}
        onChangeTheme={setThemeId}
        ambientOn={ambientOn}
        onToggleAmbient={handleToggleAmbient}
        onTriggerPulse={handleTriggerPulse}
        onOpenCommand={() => setCommandOpen(true)}
        telemetry={telemetry}
        reticle={reticle}
      />

      <main className={`relative z-20 ${resumeOpen ? 'print:hidden' : ''}`}>
        <CoreHeroSection
          onNavigate={handleNavigate}
          onOpenCommand={() => setCommandOpen(true)}
          onTriggerPulse={handleTriggerPulse}
          onOpenResume={() => setResumeOpen(true)}
        />

        <ConstellationHudSection
          activeCluster={activeCluster}
          onSelectCluster={setActiveCluster}
          selectedNodeId={selectedNodeId}
          onSelectNode={(id) => setSelectedNodeId(id)}
        />

        <DeploymentsSection
          onInspectProject={(pid) => setInspectedProjectId(pid)}
        />

        <ArchitectureSection />

        <UplinkSection
          themeId={themeId}
          onChangeTheme={setThemeId}
        />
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
        onNavigate={handleNavigate}
        onChangeTheme={setThemeId}
        onTriggerPulse={handleTriggerPulse}
        onToggleAmbient={handleToggleAmbient}
        onInspectProject={(pid) => setInspectedProjectId(pid)}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  )
}
