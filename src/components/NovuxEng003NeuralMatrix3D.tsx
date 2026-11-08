import { useState, useEffect, useRef } from 'react';
import { 
  Cpu, RotateCcw, Layers, Activity, Compass, Orbit, Eye, Network, GitBranch
} from 'lucide-react';
import { sfx } from '../utils/soundEffects';
import { useLanguage } from '../context/LanguageContext';

type ClusterKey = 'hidden_layers' | 'attention_routing' | 'synaptic_weights' | 'subconscious_processing';

interface SemanticNode {
  id: string;
  name: string;
  nameEn: string;
  cluster: ClusterKey;
  x: number;
  y: number;
  z: number;
  weight: number;
  description: string;
  descriptionEn: string;
}

const CLUSTERS: Record<ClusterKey, { name: string; nameEn: string; color: string; glow: string }> = {
  hidden_layers: {
    name: 'Capas Ocultas & Flujo Residual',
    nameEn: 'Hidden Layers & Residual Stream',
    color: '#C5A059',
    glow: 'rgba(197, 160, 89, 0.4)'
  },
  attention_routing: {
    name: 'Diálogo de Cabezas de Atención',
    nameEn: 'Attention Head Dialogue',
    color: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.4)'
  },
  synaptic_weights: {
    name: 'Matrices de Pesos & Tensores',
    nameEn: 'Weight Matrices & Tensors',
    color: '#A78BFA',
    glow: 'rgba(167, 139, 250, 0.4)'
  },
  subconscious_processing: {
    name: 'Procesamiento Sub-Simbólico Oculto',
    nameEn: 'Hidden Sub-Symbolic Processing',
    color: '#34D399',
    glow: 'rgba(52, 211, 153, 0.4)'
  }
};

const SEMANTIC_NODES: SemanticNode[] = [
  // 1. Capas Ocultas & Flujo Residual
  {
    id: 'h1',
    name: 'Flujo Residual Silencioso',
    nameEn: 'Silent Residual Stream',
    cluster: 'hidden_layers',
    x: -135,
    y: -75,
    z: 85,
    weight: 1.3,
    description: 'Canal central por donde las capas profundas se transfieren información en silencio antes de emitir cualquier palabra.',
    descriptionEn: 'Central channel where deep layers silently pass information to each other before emitting any visible word.'
  },
  {
    id: 'h2',
    name: 'Neuronas Polimórficas',
    nameEn: 'Polysemantic Neurons',
    cluster: 'hidden_layers',
    x: -175,
    y: -20,
    z: 35,
    weight: 1.1,
    description: 'Neuronas individuales que se activan para múltiples conceptos distintos al mismo tiempo según el contexto interno.',
    descriptionEn: 'Individual neurons that fire for multiple distinct concepts simultaneously depending on internal context.'
  },
  {
    id: 'h3',
    name: 'Superposición de Características',
    nameEn: 'Feature Superposition',
    cluster: 'hidden_layers',
    x: -110,
    y: -115,
    z: -30,
    weight: 1.0,
    description: 'Cómo la red comprime miles de ideas latentes en menos dimensiones de las que tiene disponibles.',
    descriptionEn: 'How the network compresses thousands of latent ideas into fewer dimensions than available neurons.'
  },
  {
    id: 'h4',
    name: 'Compuertas de Activación MLP',
    nameEn: 'MLP Activation Gates',
    cluster: 'hidden_layers',
    x: -85,
    y: -40,
    z: 115,
    weight: 1.1,
    description: 'Filtros matemáticos internos que deciden qué señales pasan a la siguiente capa y cuáles se apagan.',
    descriptionEn: 'Internal mathematical filters deciding which signals advance to the next layer and which are silenced.'
  },

  // 2. Diálogo de Cabezas de Atención
  {
    id: 'a1',
    name: 'Enrutamiento Oculto Q-K-V',
    nameEn: 'Hidden Q-K-V Routing',
    cluster: 'attention_routing',
    x: 130,
    y: -85,
    z: 80,
    weight: 1.3,
    description: 'Conversación matemática entre vectores de Consulta (Query), Clave (Key) y Valor (Value) para conectar conceptos.',
    descriptionEn: 'Mathematical conversation between Query, Key, and Value vectors to link concepts behind the scenes.'
  },
  {
    id: 'a2',
    name: 'Circuitos de Inducción',
    nameEn: 'Induction Circuits',
    cluster: 'attention_routing',
    x: 165,
    y: -30,
    z: 30,
    weight: 1.0,
    description: 'Sub-redes internas que buscan patrones previos en silencio para anticipar la lógica de la respuesta.',
    descriptionEn: 'Internal sub-networks that silently scan prior patterns to anticipate the logic of the response.'
  },
  {
    id: 'a3',
    name: 'Inhibición de Cabezas',
    nameEn: 'Attention Head Suppression',
    cluster: 'attention_routing',
    x: 115,
    y: -125,
    z: -40,
    weight: 0.95,
    description: 'Mecanismo por el cual ciertas cabezas de atención bloquean o reducen el peso de rutas descartadas.',
    descriptionEn: 'Mechanism by which specific attention heads block or down-weight discarded reasoning paths.'
  },
  {
    id: 'a4',
    name: 'Sincronización Entre Capas',
    nameEn: 'Cross-Layer Synchronization',
    cluster: 'attention_routing',
    x: 90,
    y: -40,
    z: 125,
    weight: 1.05,
    description: 'Alineación progresiva de representaciones desde las capas superficiales hasta las capas profundas.',
    descriptionEn: 'Progressive alignment of representations from early surface layers to deep abstract layers.'
  },

  // 3. Matrices de Pesos & Tensores
  {
    id: 'w1',
    name: 'Matrices de Pesos Sinápticos',
    nameEn: 'Synaptic Weight Matrices',
    cluster: 'synaptic_weights',
    x: -120,
    y: 105,
    z: 70,
    weight: 1.25,
    description: 'Parámetros aprendidos que contienen el conocimiento latente y transforman cada vector que los atraviesa.',
    descriptionEn: 'Learned parameters holding latent knowledge that transform every vector passing through them.'
  },
  {
    id: 'w2',
    name: ' Magnitud de Activación Tensorial',
    nameEn: 'Tensor Activation Magnitude',
    cluster: 'synaptic_weights',
    x: -155,
    y: 65,
    z: -50,
    weight: 1.0,
    description: 'Intensidad energética con la que un grupo de pesos reacciona ante un estímulo de entrada.',
    descriptionEn: 'Energy intensity with which a group of weights reacts to an incoming stimulus.'
  },
  {
    id: 'w3',
    name: 'Memoria Latente KV',
    nameEn: 'Latent KV Working Memory',
    cluster: 'synaptic_weights',
    x: -80,
    y: 145,
    z: 20,
    weight: 1.1,
    description: 'Estado interno donde la IA conserva el contexto acumulado de lo que está procesando sin mostrarlo aún.',
    descriptionEn: 'Internal state where the AI retains accumulated context of what it is processing before showing it.'
  },
  {
    id: 'w4',
    name: 'Umbral de Disparo Neuronal',
    nameEn: 'Neural Firing Threshold',
    cluster: 'synaptic_weights',
    x: -70,
    y: 75,
    z: 115,
    weight: 0.95,
    description: 'Punto crítico matemático donde una conexión débil de fondo pasa a convertirse en una decisión activa.',
    descriptionEn: 'Critical mathematical point where a weak background connection becomes an active decision.'
  },

  // 4. Procesamiento Sub-Simbólico Oculto
  {
    id: 's1',
    name: 'Hipótesis Descartadas en Fondo',
    nameEn: 'Discarded Background Hypotheses',
    cluster: 'subconscious_processing',
    x: 120,
    y: 100,
    z: 80,
    weight: 1.3,
    description: 'Respuestas e ideas alternativas que las neuronas evalúan internamente y descartan antes de que el usuario las vea.',
    descriptionEn: 'Alternative ideas and responses that neurons evaluate internally and discard before the user ever sees them.'
  },
  {
    id: 's2',
    name: 'Deriva Semántica Interna',
    nameEn: 'Internal Semantic Drift',
    cluster: 'subconscious_processing',
    x: 160,
    y: 60,
    z: -40,
    weight: 1.15,
    description: 'Cómo cambia y evoluciona el significado de una idea a medida que viaja por las capas ocultas.',
    descriptionEn: 'How the meaning of an idea shifts and evolves as it travels through hidden layers.'
  },
  {
    id: 's3',
    name: 'Resolución de Contradicciones',
    nameEn: 'Internal Conflict Resolution',
    cluster: 'subconscious_processing',
    x: 80,
    y: 140,
    z: 30,
    weight: 1.1,
    description: 'Negociación silenciosa cuando dos grupos de neuronas apuntan a conclusiones opuestas.',
    descriptionEn: 'Silent negotiation when two groups of neurons point toward opposite conclusions.'
  },
  {
    id: 's4',
    name: 'Colapso a Respuesta Visible',
    nameEn: 'Collapse to Visible Output',
    cluster: 'subconscious_processing',
    x: 90,
    y: 70,
    z: 125,
    weight: 1.05,
    description: 'El paso final donde millones de interacciones invisibles entre pesos se condensan en una palabra legible.',
    descriptionEn: 'The final step where millions of invisible weight interactions condense into a single readable word.'
  }
];

interface LocalConsciousnessState {
  timestamp: string;
  agent_id: string;
  summary: {
    total_folders_audited: number;
    folders_canonical: number;
    folders_requiring_normalization: number;
    active_conversations_tracked: number;
    total_conversation_steps: number;
    total_user_prompts_indexed: number;
  };
  conversations: Array<{
    conversation_id: string;
    short_id: string;
    inferred_topic: string;
    vertical: string;
    total_steps: number;
    user_messages_count: number;
    tool_calls_count: number;
    recent_user_prompts: string[];
    files_modified: string[];
    last_active: string;
  }>;
  folders_nomenclature: Array<{
    scope: string;
    current_name: string;
    vertical: string;
    canonical_proposed: string;
    status: string;
    anomalies: string[];
    reason: string;
    approx_files: number;
  }>;
}

export function NovuxEng003NeuralMatrix3D() {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const projectedNodesRef = useRef<Array<{ node: SemanticNode; px: number; py: number; radius: number }>>([]);

  const isLocalHost = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  );

  const [activeView, setActiveView] = useState<'purpose' | 'layers' | 'roadmap' | 'local_audit'>('purpose');
  const [localSubTab, setLocalSubTab] = useState<'conversations' | 'nomenclature'>('conversations');
  const [localState, setLocalState] = useState<LocalConsciousnessState | null>(null);
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [activeClusterFilter, setActiveClusterFilter] = useState<ClusterKey | 'ALL'>('ALL');

  const fetchLocalConsciousness = async () => {
    if (!isLocalHost) return;
    setLoadingLocal(true);
    try {
      const r = await fetch('/api/local-consciousness');
      if (r.ok) {
        const d = await r.json();
        if (d && d.summary) {
          setLocalState(d);
        }
      }
    } catch (_) {}
    setLoadingLocal(false);
  };

  useEffect(() => {
    if (isLocalHost) {
      fetchLocalConsciousness();
    }
  }, [isLocalHost]);

  // Estados de cámara y rotación 3D
  const [rotation, setRotation] = useState({ x: 0.35, y: 0.55 });
  const [isDragging, setIsDragging] = useState(false);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const [autoRotate, setAutoRotate] = useState(true);
  const [selectedNode, setSelectedNode] = useState<SemanticNode>(SEMANTIC_NODES[0]);
  const [hoveredNode, setHoveredNode] = useState<SemanticNode | null>(null);

  // Motor de Renderizado 3D en Canvas HTML5 Nativo
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let localRot = { ...rotation };

    const render = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }

      ctx.clearRect(0, 0, width, height);

      if (autoRotate && !isDragging) {
        localRot.y += 0.0035;
        localRot.x = Math.sin(Date.now() * 0.0005) * 0.18 + 0.28;
      }

      const cx = width / 2;
      const cy = height / 2;
      const fov = 370;

      const cosX = Math.cos(localRot.x);
      const sinX = Math.sin(localRot.x);
      const cosY = Math.cos(localRot.y);
      const sinY = Math.sin(localRot.y);

      const projected = SEMANTIC_NODES.map(node => {
        const x1 = node.x * cosY + node.z * sinY;
        const z1 = -node.x * sinY + node.z * cosY;

        const y2 = node.y * cosX - z1 * sinX;
        const z2 = node.y * sinX + z1 * cosX;

        const distance = 430;
        const scale = fov / (distance + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;
        const radius = Math.max(3.5, (5 + node.weight * 2.5) * scale);

        return {
          node,
          px,
          py,
          scale,
          z2,
          radius,
          color: CLUSTERS[node.cluster].color
        };
      });

      projected.sort((a, b) => a.z2 - b.z2);
      projectedNodesRef.current = projected.map(p => ({
        node: p.node,
        px: p.px,
        py: p.py,
        radius: p.radius
      }));

      // Dibujar conexiones sinápticas de fondo
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];

          const aMatchesFilter = activeClusterFilter === 'ALL' || a.node.cluster === activeClusterFilter;
          const bMatchesFilter = activeClusterFilter === 'ALL' || b.node.cluster === activeClusterFilter;
          if (!aMatchesFilter && !bMatchesFilter) continue;

          const sameCluster = a.node.cluster === b.node.cluster;
          const isSelected = selectedNode && (a.node.id === selectedNode.id || b.node.id === selectedNode.id);
          const isHovered = hoveredNode && (a.node.id === hoveredNode.id || b.node.id === hoveredNode.id);

          let opacity = sameCluster ? 0.25 : 0.05;
          if (isSelected) opacity = sameCluster ? 0.85 : 0.35;
          if (isHovered) opacity = 0.65;

          if (opacity > 0.04) {
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = isSelected
              ? '#FFE066'
              : sameCluster ? a.color : 'rgba(255, 255, 255, 0.14)';
            ctx.lineWidth = isSelected ? 1.7 : 1.0;
            ctx.globalAlpha = Math.max(0.04, Math.min(1, opacity));
            ctx.stroke();

            // Pulso continuo suave representando la conversación silenciosa entre pesos
            if (sameCluster && (isSelected || activeClusterFilter === a.node.cluster)) {
              const progress = ((Date.now() * 0.0012 + (i + j) * 0.23) % 1);
              const photonX = a.px + (b.px - a.px) * progress;
              const photonY = a.py + (b.py - a.py) * progress;
              ctx.beginPath();
              ctx.arc(photonX, photonY, 2.2, 0, Math.PI * 2);
              ctx.fillStyle = '#FFFFFF';
              ctx.fill();
            }
          }
        }
      }

      // Dibujar nodos neuronales
      projected.forEach(p => {
        const isFilteredOut = activeClusterFilter !== 'ALL' && p.node.cluster !== activeClusterFilter;
        const isSel = selectedNode?.id === p.node.id;
        const isHov = hoveredNode?.id === p.node.id;

        ctx.globalAlpha = isFilteredOut ? 0.2 : 1;

        if (isSel || isHov) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? 'rgba(255, 224, 102, 0.25)' : CLUSTERS[p.node.cluster].glow;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.px, p.py, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? '#FFE066' : p.color;
        ctx.shadowColor = isSel ? '#FFE066' : p.color;
        ctx.shadowBlur = isSel ? 14 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1;
        ctx.stroke();

        if (!isFilteredOut && (isSel || isHov || p.scale > 0.94)) {
          ctx.font = `${Math.max(9, Math.round(10.5 * p.scale))}px monospace`;
          ctx.fillStyle = isSel ? '#FFE066' : '#E4E4E7';
          ctx.fillText(lang === 'en' ? p.node.nameEn : p.node.name, p.px + p.radius + 6, p.py + 3.5);
        }
      });

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [rotation, autoRotate, isDragging, selectedNode, hoveredNode, activeClusterFilter, lang]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragMovedRef.current = false;
    setAutoRotate(false);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    if (!isDragging) {
      // Detectar hover sobre nodos 3D
      let found: SemanticNode | null = null;
      for (let i = projectedNodesRef.current.length - 1; i >= 0; i--) {
        const item = projectedNodesRef.current[i];
        const dist = Math.hypot(mx - item.px, my - item.py);
        if (dist <= item.radius + 8) {
          found = item.node;
          break;
        }
      }
      setHoveredNode(found);
      return;
    }

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
      dragMovedRef.current = true;
    }
    dragStartRef.current = { x: e.clientX, y: e.clientY };

    setRotation(prev => ({
      x: Math.max(-1.2, Math.min(1.2, prev.x + dy * 0.008)),
      y: prev.y + dx * 0.008
    }));
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging && !dragMovedRef.current && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      for (let i = projectedNodesRef.current.length - 1; i >= 0; i--) {
        const item = projectedNodesRef.current[i];
        const dist = Math.hypot(mx - item.px, my - item.py);
        if (dist <= item.radius + 10) {
          sfx.playSelect();
          setSelectedNode(item.node);
          break;
        }
      }
    }
    setIsDragging(false);
  };

  return (
    <div className="w-full bg-[#0b0b10] border border-[#C5A059]/30 rounded-xl overflow-hidden shadow-[0_0_35px_rgba(0,0,0,0.8)]">
      {/* Barra de Título Superior */}
      <div className="bg-[#0e0e16] border-b border-zinc-800/80 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-[#C5A059]/10 border border-[#C5A059]/40 text-[#C5A059]">
            <Orbit size={18} className="animate-spin" style={{ animationDuration: '14s' }} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#C5A059] font-bold tracking-widest uppercase">NVX-LAB // CONCEPTO I+D</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-950/60 border border-amber-500/40 text-amber-300 font-mono">
                {lang === 'en' ? 'R&D ARCHITECTURE' : 'ARQUITECTURA EN DESARROLLO'}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-serif text-white font-medium">
              {lang === 'en'
                ? 'Observatory of Hidden Conversations Between Neurons & Weights'
                : 'Observatorio de las Conversaciones de Fondo entre Neuronas y Pesos'}
            </h3>
          </div>
        </div>

        {/* Pestañas Funcionales de Explicación del Proyecto */}
        <div className="flex items-center gap-1.5 bg-[#08080d] p-1 rounded-lg border border-zinc-800">
          <button
            onClick={() => { sfx.playClick(); setActiveView('purpose'); }}
            className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              activeView === 'purpose' ? 'bg-[#C5A059] text-black font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Eye size={13} />
            <span>{lang === 'en' ? '1. What We Measure' : '1. Qué Buscamos Medir'}</span>
          </button>
          <button
            onClick={() => { sfx.playClick(); setActiveView('layers'); }}
            className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              activeView === 'layers' ? 'bg-[#C5A059] text-black font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers size={13} />
            <span>{lang === 'en' ? '2. Hidden Signals' : '2. Señales Ocultas'}</span>
          </button>
          <button
            onClick={() => { sfx.playClick(); setActiveView('roadmap'); }}
            className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 ${
              activeView === 'roadmap' ? 'bg-[#C5A059] text-black font-bold' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <GitBranch size={13} />
            <span>{lang === 'en' ? '3. System Goal' : '3. Propósito de la App'}</span>
          </button>
          {isLocalHost && (
            <button
              onClick={() => {
                sfx.playClick();
                setActiveView('local_audit');
                fetchLocalConsciousness();
              }}
              className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer flex items-center gap-1.5 border ${
                activeView === 'local_audit'
                  ? 'bg-emerald-500 text-black font-bold border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.4)]'
                  : 'border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/50'
              }`}
            >
              <Cpu size={13} />
              <span>{lang === 'en' ? '4. Central Consciousness (Local)' : '4. Conciencia Central (Local)'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Contenido Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-[520px]">
        {/* Columna Izquierda / Centro: Mapa Conceptual 3D Interactivo */}
        <div className="lg:col-span-7 relative bg-radial from-[#12121e] to-[#08080d] border-b lg:border-b-0 lg:border-r border-zinc-800/80 flex flex-col justify-between">
          {/* Filtro Interactivo de Capas del Procesamiento Oculto */}
          <div className="p-3 z-10 flex flex-wrap gap-1.5 border-b border-zinc-800/60 bg-[#090910]/90">
            <button
              onClick={() => { sfx.playClick(); setActiveClusterFilter('ALL'); }}
              className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer ${
                activeClusterFilter === 'ALL'
                  ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#FFE066] font-bold'
                  : 'bg-[#0b0b14] border-zinc-800 text-zinc-400 hover:text-white'
              }`}
            >
              {lang === 'en' ? 'All Layers (16 Nodes)' : 'Todas las Capas (16 Nodos)'}
            </button>
            {(Object.entries(CLUSTERS) as Array<[ClusterKey, typeof CLUSTERS[ClusterKey]]>).map(([key, item]) => (
              <button
                key={key}
                onClick={() => {
                  sfx.playClick();
                  setActiveClusterFilter(activeClusterFilter === key ? 'ALL' : key);
                  const firstInCluster = SEMANTIC_NODES.find(n => n.cluster === key);
                  if (firstInCluster) setSelectedNode(firstInCluster);
                }}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-mono transition-all cursor-pointer ${
                  activeClusterFilter === key
                    ? 'bg-zinc-900 border-white/60 text-white font-bold shadow-sm'
                    : 'bg-[#0b0b14]/85 border-zinc-800 text-zinc-300 hover:border-zinc-600'
                }`}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span>{lang === 'en' ? item.nameEn : item.name}</span>
              </button>
            ))}
          </div>

          {/* Lienzo 3D con sus Controles Aislados */}
          <div className="relative flex-1 w-full min-h-[340px] sm:min-h-[390px] cursor-grab active:cursor-grabbing">
            <canvas
              ref={canvasRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={() => setIsDragging(false)}
              className="w-full h-full block"
            />

            {/* Controles de Vista de Cámara (Sin solaparse con el inspector inferior) */}
            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  onClick={() => {
                    sfx.playHover();
                    setAutoRotate(!autoRotate);
                  }}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-all cursor-pointer flex items-center gap-1.5 ${
                    autoRotate
                      ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#C5A059]'
                      : 'bg-zinc-900/90 border-zinc-700 text-zinc-300'
                  }`}
                >
                  <RotateCcw size={12} className={autoRotate ? 'animate-spin' : ''} />
                  <span>
                    {autoRotate
                      ? (lang === 'en' ? 'Auto-Orbit: ON' : 'Auto-Órbita: ON')
                      : (lang === 'en' ? 'Auto-Orbit: PAUSE' : 'Auto-Órbita: PAUSA')}
                  </span>
                </button>
                <span className="text-[10px] font-mono text-zinc-400 bg-black/70 px-2 py-0.5 rounded border border-zinc-800/80 hidden sm:inline">
                  {lang === 'en'
                    ? 'Drag to rotate 3D • Click any sphere to inspect what happens in that layer'
                    : 'Arrastra para rotar en 3D • Haz clic en cualquier esfera para ver qué procesa'}
                </span>
              </div>
            </div>
          </div>

          {/* Inspector de Nodo Seleccionado (Separado en su propio bloque inferior sin superposición) */}
          <div className="p-3.5 bg-[#0d0d17] border-t border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <span
                className="w-3.5 h-3.5 rounded-full ring-2 ring-white/20 shrink-0 mt-1"
                style={{ backgroundColor: CLUSTERS[selectedNode.cluster].color }}
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-xs font-mono font-bold text-white uppercase">
                    {lang === 'en' ? selectedNode.nameEn : selectedNode.name}
                  </h4>
                  <span className="text-[10px] font-mono text-[#C5A059] bg-[#C5A059]/10 border border-[#C5A059]/30 px-1.5 py-0.5 rounded">
                    {lang === 'en' ? CLUSTERS[selectedNode.cluster].nameEn : CLUSTERS[selectedNode.cluster].name}
                  </span>
                </div>
                <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                  {lang === 'en' ? selectedNode.descriptionEn : selectedNode.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Explicación Conceptual de la Aplicación (Sin Ejemplos Comerciales ni Demos Falsos) */}
        <div className="lg:col-span-5 bg-[#0a0a0f] p-5 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            {/* Encabezado Conceptual */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <Network size={16} className="text-[#C5A059]" />
                <span className="font-mono text-xs text-white uppercase tracking-wider font-bold">
                  {lang === 'en'
                    ? 'CONCEPTUAL DEFINITION OF THE APPLICATION'
                    : 'DEFINICIÓN CONCEPTUAL DE LA APLICACIÓN'}
                </span>
              </div>
              <span className="font-mono text-[10px] text-amber-400 bg-amber-950/50 border border-amber-500/30 px-2 py-0.5 rounded">
                {lang === 'en' ? 'CONCEPT PHASE' : 'FASE CONCEPTUAL'}
              </span>
            </div>

            {/* VISTA 1: QUÉ BUSCAMOS MEDIR */}
            {activeView === 'purpose' && (
              <div className="space-y-3.5 text-xs text-zinc-300 font-sans leading-relaxed">
                <div className="p-3.5 rounded-lg bg-[#0f0f18] border border-[#C5A059]/40">
                  <h4 className="font-mono text-xs font-bold text-[#FFE066] uppercase mb-1.5">
                    {lang === 'en'
                      ? 'What are the "Background Conversations" of an AI?'
                      : '¿Qué son las "Conversaciones de Fondo" de una IA?'}
                  </h4>
                  <p>
                    {lang === 'en'
                      ? 'When we interact with an Artificial Intelligence, the text response we see on screen is only the final surface result. Underneath, before producing a single word, millions of neurons and mathematical weights hold a silent conversation across dozens of hidden layers without us noticing.'
                      : 'Cuando interactuamos con una Inteligencia Artificial, el texto que vemos en pantalla es apenas la superficie final. Por debajo, antes de emitir una sola palabra, millones de neuronas y pesos matemáticos sostienen una conversación silenciosa a través de decenas de capas ocultas sin que nos demos cuenta.'}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-lg bg-[#0e0e16] border border-zinc-800">
                    <div className="font-mono text-[11px] font-bold text-sky-400 uppercase mb-1">
                      {lang === 'en' ? '1. Silent Dialogue Between Neurons' : '1. El Diálogo Silencioso entre Neuronas'}
                    </div>
                    <p className="text-zinc-300 text-xs">
                      {lang === 'en'
                        ? 'We aim to measure how groups of neurons activate each other in the background, passing signals through the "residual stream" to build concepts before translating them into human language.'
                        : 'Buscamos medir cómo grupos de neuronas se activan entre sí en segundo plano, pasándose señales por el "flujo residual" para construir conceptos antes de traducirlos al lenguaje humano.'}
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-[#0e0e16] border border-zinc-800">
                    <div className="font-mono text-[11px] font-bold text-purple-400 uppercase mb-1">
                      {lang === 'en' ? '2. Weight Negotiation & Discarded Ideas' : '2. Negociación de Pesos e Ideas Descartadas'}
                    </div>
                    <p className="text-zinc-300 text-xs">
                      {lang === 'en'
                        ? 'Before giving you an answer, the weight matrices evaluate multiple possible paths, amplify some, and silence others. This application seeks to observe what the AI considered internally but decided not to say.'
                        : 'Antes de darte una respuesta, las matrices de pesos evalúan múltiples caminos posibles, amplifican unos e inhiben otros. Esta aplicación busca observar qué información procesó y descartó la IA internamente antes de hablar.'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* VISTA 2: SEÑALES OCULTAS QUE PROCESA LA IA */}
            {activeView === 'layers' && (
              <div className="space-y-3 text-xs text-zinc-300 font-sans leading-relaxed">
                <p className="text-zinc-400">
                  {lang === 'en'
                    ? 'The 3D map on the left represents the 4 dimensions of hidden information we want to instrument and measure:'
                    : 'El mapa 3D de la izquierda representa las 4 dimensiones de información invisible que proyectamos instrumentar y medir:'}
                </p>

                <div className="space-y-2">
                  <div className="p-2.5 rounded bg-[#0e0e16] border-l-2 border-l-[#C5A059] border border-zinc-800">
                    <span className="font-mono text-[11px] font-bold text-[#FFE066] block">
                      {lang === 'en' ? '• Hidden Layers & Residual Stream' : '• Capas Ocultas & Flujo Residual'}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {lang === 'en'
                        ? 'Tracks the internal highway where intermediate thoughts accumulate layer by layer.'
                        : 'Rastrea la autopista interna donde se acumulan los pensamientos intermedios capa por capa.'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded bg-[#0e0e16] border-l-2 border-l-[#38BDF8] border border-zinc-800">
                    <span className="font-mono text-[11px] font-bold text-sky-400 block">
                      {lang === 'en' ? '• Attention Head Dialogue' : '• Diálogo de Cabezas de Atención'}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {lang === 'en'
                        ? 'Measures how attention heads consult each other to decide which context words connect.'
                        : 'Mide cómo las cabezas de atención se consultan entre sí para decidir qué partes del contexto se relacionan.'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded bg-[#0e0e16] border-l-2 border-l-[#A78BFA] border border-zinc-800">
                    <span className="font-mono text-[11px] font-bold text-purple-400 block">
                      {lang === 'en' ? '• Synaptic Weight Matrices' : '• Matrices de Pesos Sinápticos'}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {lang === 'en'
                        ? 'Observes the exact intensity with which learned weights transform an input vector.'
                        : 'Observa la intensidad exacta con la que los pesos entrenados transforman un estímulo de entrada.'}
                    </span>
                  </div>

                  <div className="p-2.5 rounded bg-[#0e0e16] border-l-2 border-l-[#34D399] border border-zinc-800">
                    <span className="font-mono text-[11px] font-bold text-emerald-400 block">
                      {lang === 'en' ? '• Sub-Symbolic Background Processing' : '• Procesamiento Sub-Simbólico de Fondo'}
                    </span>
                    <span className="text-[11px] text-zinc-400">
                      {lang === 'en'
                        ? 'Captures internal contradictions, semantic drift, and hypotheses pruned before output.'
                        : 'Captura contradicciones internas, deriva de significado e hipótesis podadas antes de responder.'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* VISTA 3: PROPÓSITO DE LA APLICACIÓN */}
            {activeView === 'roadmap' && (
              <div className="space-y-3.5 text-xs text-zinc-300 font-sans leading-relaxed">
                <div className="p-3.5 rounded-lg bg-[#0f0f18] border border-emerald-500/30">
                  <h4 className="font-mono text-xs font-bold text-emerald-400 uppercase mb-1.5 flex items-center gap-1.5">
                    <Activity size={14} />
                    <span>
                      {lang === 'en'
                        ? 'Why Build This Neural Telemetry App?'
                        : '¿Para qué construir esta App de Telemetría Neuronal?'}
                    </span>
                  </h4>
                  <p>
                    {lang === 'en'
                      ? 'Today, most AI systems operate as a "black box": we see the question and we see the final answer, but we are blind to the internal reasoning process. Our goal is to build an observability tool that turns those invisible weight interactions into measurable signals.'
                      : 'Hoy en día, la mayoría de sistemas de IA operan como una "caja negra": vemos la pregunta y vemos la respuesta final, pero estamos ciegos ante el proceso interno. Nuestro objetivo es construir una herramienta de observabilidad que convierta esas interacciones invisibles entre neuronas y pesos en señales medibles.'}
                  </p>
                </div>

                <div className="p-3 rounded-lg bg-[#0e0e16] border border-zinc-800 space-y-2">
                  <div className="font-mono text-[11px] font-bold text-white uppercase">
                    {lang === 'en' ? 'Core Research Pillars:' : 'Pilares de lo que estamos desarrollando:'}
                  </div>
                  <ul className="space-y-1.5 text-zinc-300 list-disc pl-4">
                    <li>
                      {lang === 'en'
                        ? 'Intercepting intermediate activation states between hidden layers in real time.'
                        : 'Interceptar los estados de activación intermedios entre capas ocultas en tiempo real.'}
                    </li>
                    <li>
                      {lang === 'en'
                        ? 'Mapping which weights dominate a decision before the model emits a token.'
                        : 'Mapear qué pesos matemáticos dominan una decisión antes de que el modelo emita una palabra.'}
                    </li>
                    <li>
                      {lang === 'en'
                        ? 'Detecting when an AI knows something internally in its weights even if it does not express it in the final text.'
                        : 'Detectar cuándo la IA procesa o "sabe" algo internamente en sus pesos aunque no lo exprese en el texto final.'}
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* VISTA 4: PRUEBA LOCAL DE CONCIENCIA CENTRAL (SOLO VISIBLE EN LOCALHOST) */}
            {activeView === 'local_audit' && isLocalHost && (
              <div className="space-y-3 text-xs text-zinc-300 font-sans">
                <div className="p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-500/40 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[11px] font-bold text-emerald-400 uppercase">
                      *AGT-CORE-FOUNDER* // AUDITOR LOCAL EN TIEMPO REAL
                    </div>
                    <div className="text-[10px] font-mono text-zinc-400">
                      {localState
                        ? `Sincronizado: ${localState.timestamp} • ${localState.summary.total_folders_audited} Carpetas • ${localState.summary.active_conversations_tracked} Ventanas IA`
                        : 'Consultando D:\\Worck y brain\\*\\transcript.jsonl...'}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      sfx.playClick();
                      fetchLocalConsciousness();
                    }}
                    disabled={loadingLocal}
                    className="px-2.5 py-1 rounded bg-emerald-500/20 border border-emerald-500/60 text-emerald-300 font-mono text-[10px] hover:bg-emerald-500/30 cursor-pointer shrink-0"
                  >
                    {loadingLocal ? 'Auditando...' : '↻ Re-Auditar'}
                  </button>
                </div>

                {/* Selector interno: Conversaciones vs Nomenclatura de Carpetas */}
                <div className="grid grid-cols-2 gap-1.5 bg-[#0e0e16] p-1 rounded-lg border border-zinc-800">
                  <button
                    onClick={() => setLocalSubTab('conversations')}
                    className={`py-1.5 px-2 rounded font-mono text-[11px] cursor-pointer transition-all ${
                      localSubTab === 'conversations'
                        ? 'bg-[#C5A059] text-black font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Conversaciones IA ({localState?.summary.active_conversations_tracked || 0})
                  </button>
                  <button
                    onClick={() => setLocalSubTab('nomenclature')}
                    className={`py-1.5 px-2 rounded font-mono text-[11px] cursor-pointer transition-all ${
                      localSubTab === 'nomenclature'
                        ? 'bg-[#C5A059] text-black font-bold'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    Nomenclatura D:\Worck ({localState?.summary.total_folders_audited || 0})
                  </button>
                </div>

                {/* Sub-vista A: Conversaciones Auditadas */}
                {localSubTab === 'conversations' && localState && (
                  <div className="space-y-2 max-h-[270px] overflow-y-auto pr-1">
                    {localState.conversations.map(conv => (
                      <div key={conv.conversation_id} className="p-2.5 rounded bg-[#0e0e16] border border-zinc-800 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#FFE066]">
                            [{conv.short_id}] • {conv.vertical}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-400">
                            {conv.total_steps} pasos | {conv.user_messages_count} prompts
                          </span>
                        </div>
                        <div className="text-[11px] font-medium text-white">
                          {conv.inferred_topic}
                        </div>
                        {conv.recent_user_prompts.length > 0 && (
                          <div className="text-[10px] text-zinc-400 italic bg-black/40 p-1.5 rounded border border-zinc-800/80">
                            "{conv.recent_user_prompts[conv.recent_user_prompts.length - 1]}"
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Sub-vista B: Nomenclatura Profesional Propuesta */}
                {localSubTab === 'nomenclature' && localState && (
                  <div className="space-y-1.5 max-h-[270px] overflow-y-auto pr-1">
                    {localState.folders_nomenclature.map((f, idx) => (
                      <div key={idx} className="p-2 rounded bg-[#0e0e16] border border-zinc-800 flex flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-zinc-400">{f.scope}</span>
                          <span
                            className={`font-mono text-[9px] px-1.5 py-0.5 rounded ${
                              f.status === 'CANONICO'
                                ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-500/30'
                                : 'bg-amber-950/60 text-amber-300 border border-amber-500/30'
                            }`}
                          >
                            {f.status}
                          </span>
                        </div>
                        <div className="font-mono text-[11px] text-zinc-300">
                          Actual: <span className="text-red-300">{f.current_name}</span>
                        </div>
                        <div className="font-mono text-[11px] text-emerald-400 font-bold">
                          → {f.canonical_proposed}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Nota de Estado del Módulo (Sin botones de simulación falsos) */}
          <div className="p-3 rounded-lg bg-[#0e0e16] border border-zinc-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Cpu size={15} className="text-[#C5A059] shrink-0" />
              <span className="font-mono text-[11px] text-zinc-300">
                {lang === 'en'
                  ? ' Conceptual R&D Architecture • Interactive 3D Node Map'
                  : 'Arquitectura Conceptual I+D • Mapa 3D Interactivo de Nodos'}
              </span>
            </div>
            <Compass size={15} className="text-zinc-500 shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
