type Section={heading:string;paragraphs:string[];metrics?:{label:string;value:string}[]};
type Study={context:string;summary:string;sections:Section[];sources?:{label:string;href:string}[]};
export const caseStudies:Record<string,Study>={
  "proteinmod": {
    "context": "Independent research · Computational biology",
    "summary": "I developed ProteinMod to study protein mutation-effect prediction and the factors that determine whether a model transfers to unfamiliar proteins and families.",
    "sections": [
      {
        "heading": "Representation and modeling",
        "paragraphs": [
          "I built a Python benchmarking pipeline that combines sequence-based representations with structural information. It compares one-hot ridge regression, frozen ESM-2 and ProteinMPNN embeddings, residue-level graph neural networks, bidirectional cross-attention and ESM-2 LoRA. The graph implementation uses residue and edge features for message passing, while the hybrid regressor masks padded mutation positions during attention.",
          "I organized the experiments around variant-, protein- and family-held-out splits. The family runner records model selection, fixed seeds, predictions and per-family correlations; the ridge geometry experiments isolate the effects of preprocessing and regularization. The pipeline also covers assay metadata, stability/function multitask learning and uncertainty calibration."
        ]
      },
      {
        "heading": "Results",
        "paragraphs": [
          "Across eight domains, four Pfam families and 768 measured variants in the M12 stability-effect ranking benchmark, structural ridge achieved the strongest held-out-family correlation among the four models shown below. Frozen embeddings remained competitive with graph networks and attention-based models.",
          "In a separate controlled development cohort, unscaled ESM ridge reached 0.3449 versus 0.2044 for scaled ESM ridge. The M19 expanded validation-selected ridge search reached 0.1471. These experiments shifted my attention from architectural complexity toward representation geometry, supervision and evaluation design."
        ],
        "metrics": [
          {
            "label": "Structural ridge · family-held-out Spearman",
            "value": "0.4298"
          },
          {
            "label": "Frozen ESM-2 ridge",
            "value": "0.4008"
          },
          {
            "label": "Bidirectional cross-attention",
            "value": "0.3503"
          },
          {
            "label": "Last-block ESM-2 LoRA",
            "value": "0.3426"
          }
        ]
      },
      {
        "heading": "Research direction",
        "paragraphs": [
          "ProteinMod is now the experimental platform for my work on biological AI generalization and identifiability. I am particularly interested in separating the effects of representation, model capacity and available biological measurements."
        ]
      }
    ],
    "sources": [
      {
        "label": "Family experiment implementation",
        "href": "https://github.com/adithyakupad/proteinmod/blob/main/src/proteinmod/family_experiments.py"
      },
      {
        "label": "Edge-aware graph model",
        "href": "https://github.com/adithyakupad/proteinmod/blob/main/src/proteinmod/edge_gnn.py"
      },
      {
        "label": "Cross-attention implementation",
        "href": "https://github.com/adithyakupad/proteinmod/blob/main/src/proteinmod/hybrid.py"
      },
      {
        "label": "Matched family benchmark",
        "href": "https://github.com/adithyakupad/proteinmod/blob/main/benchmarks/m12/REPORT.md"
      },
      {
        "label": "M19 experiments",
        "href": "https://github.com/adithyakupad/proteinmod/blob/main/benchmarks/m19/REPORT.md"
      }
    ]
  },
  "neuromancer": {
    "context": "Independent research · Computational neuroscience and control",
    "summary": "I built NEUROMANCER to study how to identify and control the dynamics of simulated spiking neural networks, with the longer-term goal of interfacing with living neural systems.",
    "sections": [
      {
        "heading": "Neural simulation and system identification",
        "paragraphs": [
          "The Brian2 substrate models excitatory and inhibitory spiking populations and exposes a command/receipt interface for stimulation and observation. I developed experiments comparing finite impulse response and autoregressive models, ridge initialization and recursive least squares for online identification. A residual CUSUM detector tracks changes in stimulation-response dynamics.",
          "I separated forecast timing from observation availability so online updates can be evaluated causally. The control layer projects commands into amplitude and slew constraints, and compares PI, fixed MPC and adaptive RLS-MPC policies."
        ]
      },
      {
        "heading": "Results",
        "paragraphs": [
          "On the V1 development tracking experiment, adaptive RLS-MPC reduced cumulative error by approximately 31% relative to fixed MPC; PI performed best. That result motivated a closer look at when adaptive identification actually adds value over simple feedback.",
          "I also extended the platform to reward-modulated spiking plasticity, temporal decoding, reservoir experiments and a Cortical Labs SDK simulator adapter. The SDK experiments established a causal software stimulation-response loop; the platform's experiments so far are in silico."
        ],
        "metrics": [
          {
            "label": "PI cumulative tracking error",
            "value": "11.46875 Hz·s"
          },
          {
            "label": "Adaptive RLS-MPC",
            "value": "13.12922 Hz·s"
          },
          {
            "label": "Fixed MPC",
            "value": "18.97781 Hz·s"
          }
        ]
      },
      {
        "heading": "Research direction",
        "paragraphs": [
          "I am interested in the intersection of adaptive control and neural computation: how to estimate changing dynamics, deliver feedback at the right time and understand the computational capabilities of spiking networks."
        ]
      }
    ],
    "sources": [
      {
        "label": "Online identification",
        "href": "https://github.com/adithyakupad/neuromancer/blob/main/src/neuromancer/online_identify.py"
      },
      {
        "label": "Feedback control",
        "href": "https://github.com/adithyakupad/neuromancer/blob/main/src/neuromancer/control.py"
      },
      {
        "label": "Brian2 substrate",
        "href": "https://github.com/adithyakupad/neuromancer/blob/main/src/neuromancer/substrate.py"
      },
      {
        "label": "Evidence ledger",
        "href": "https://github.com/adithyakupad/neuromancer/blob/main/reports/V2_EVIDENCE_LEDGER.md"
      }
    ]
  },
  "instinct": {
    "context": "HackGT 2026 · Collaborative engineering",
    "summary": "Aadhav and I built INSTINCT, a wearable system that converts information about approaching objects and people into directional tactile cues so emergency responders can keep their attention on patient care.",
    "sections": [
      {
        "heading": "The system",
        "paragraphs": [
          "Our prototype combines a live camera feed, YOLO person detection, tracking, a physics-based state estimator and a task-aware attention policy. The estimator uses changes in apparent size and bearing to estimate approach and time to contact. The attention policy weighs physical risk against interruption cost before selecting a left, right or neutral cue."
        ]
      },
      {
        "heading": "My contribution",
        "paragraphs": [
          "I owned the hardware and haptic integration lane: ESP32 firmware, the serial communication interface, actuator mapping and manual task-state controls. The host bridge maintains a recurring command stream and uses a READY handshake; the firmware drives directional vibration cues. I also worked on the portable camera and network setup, including Raspberry Pi camera feeds, a private wireless network and wearable hardware integration.",
          "For the next iteration, my assigned research lane was front-camera task and attention recognition, estimating interruption cost from the responder's activity rather than relying on a manual task selector."
        ]
      },
      {
        "heading": "Demonstration",
        "paragraphs": [
          "We verified the live camera-to-haptic pipeline, including persistent tracking, approach-triggered tactile feedback and manual assessment/CPR task selection. On the bench, a single ESP32 controlled two I2C Modulino Vibro actuators with distinct left and right addresses. The working camera-to-actuator demonstration was the core result of the project."
        ]
      }
    ]
  },
  "lk-dfba": {
    "context": "Styczynski Lab · Open-source scientific software",
    "summary": "I identified and fixed a regression-fitting bug in the Styczynski Lab's MATLAB implementation of Linear Kinetics Dynamic Flux Balance Analysis.",
    "sections": [
      {
        "heading": "The framework",
        "paragraphs": [
          "LK-DFBA extends steady-state flux balance analysis to time-dependent metabolite concentrations using linear kinetic constraints. The framework fits concentration-dependent flux bounds to time-course data, retaining a tractable constrained optimization formulation."
        ]
      },
      {
        "heading": "My contribution",
        "paragraphs": [
          "I reproduced a failure in the generated branch-fitting scripts and traced it to inconsistent regression identifiers. The scripts passed R and R+ rather than the LR and LR+ identifiers expected by the fitting function. I corrected the generated identifiers and fixed a related fprintf error by using curly-brace indexing to extract the character vector from a MATLAB cell array."
        ]
      },
      {
        "heading": "Validation",
        "paragraphs": [
          "I verified that the corrected LR identifier reached the intended regression-fitting pathway and submitted the fix to the lab's official repository. This was a scientific software debugging and reproducibility contribution."
        ]
      }
    ],
    "sources": [
      {
        "label": "Upstream pull request #1",
        "href": "https://github.com/gtStyLab/lk-dfba/pull/1"
      },
      {
        "label": "Source repository",
        "href": "https://github.com/adithyakupad/lk-dfba"
      }
    ]
  },
  "sod1": {
    "context": "First-author manuscript · 2026 · Unpublished",
    "summary": "I investigated whether local surface pocket remodeling and predicted global stability capture the same mutation-associated changes in ALS-linked SOD1 variants.",
    "sections": [
      {
        "heading": "Structural analysis",
        "paragraphs": [
          "We compared wild-type SOD1 with A4V, G93A and H46R using crystal structures from the Protein Data Bank. I developed Python scripts to standardize PDB inputs, parse fpocket outputs, identify mutation-proximal pockets using residue coordinates and compare geometric descriptors with the wild-type reference.",
          "The analysis calculates pocket-volume, score and druggability differences, nearest-centroid pocket matching and within-structure disruption rankings. We also examined local solvent-accessible surface area within a 6 Å shell and estimated global folding free energy changes using FoldX."
        ]
      },
      {
        "heading": "Results",
        "paragraphs": [
          "G93A showed the largest mutation-proximal pocket collapse, while A4V expanded and H46R changed comparatively little. H46R nevertheless had the largest predicted global destabilization. The local geometry and global stability rankings differed across the three variants, motivating the use of complementary structural descriptors."
        ],
        "metrics": [
          {
            "label": "A4V · pocket volume change",
            "value": "+71.0 Å³ (+28.3%)"
          },
          {
            "label": "G93A · pocket volume change",
            "value": "−144.4 Å³ (−46.0%)"
          },
          {
            "label": "H46R · pocket volume change",
            "value": "−11.8 Å³ (−3.3%)"
          },
          {
            "label": "A4V · predicted FoldX ΔΔG",
            "value": "+7.35 kcal/mol"
          },
          {
            "label": "G93A · predicted FoldX ΔΔG",
            "value": "+15.93 kcal/mol"
          },
          {
            "label": "H46R · predicted FoldX ΔΔG",
            "value": "+25.98 kcal/mol"
          }
        ]
      },
      {
        "heading": "Manuscript",
        "paragraphs": [
          "Divergent Local Surface Pocket Remodeling and Global Stability Changes in ALS-Linked SOD1 Mutations. Adithya Karthik Upadhyayula, Anil Kumar Kalvala and David Paul."
        ]
      }
    ],
    "sources": [
      {
        "label": "Pocket detection",
        "href": "https://github.com/adithyakupad/SOD1-localvglobal-scripts/blob/main/scripts/pocket_detection.py"
      },
      {
        "label": "Relative pocket disruption",
        "href": "https://github.com/adithyakupad/SOD1-localvglobal-scripts/blob/main/scripts/pocket_relative_disruption.py"
      },
      {
        "label": "Rank-order robustness",
        "href": "https://github.com/adithyakupad/SOD1-localvglobal-scripts/blob/main/scripts/rank_order_robustness.py"
      }
    ]
  },
  "jarvis": {
    "context": "Independent software engineering · macOS",
    "summary": "I built JARVIS as a local-first personal knowledge system with explicit, persistent memory and replaceable language models.",
    "sections": [
      {
        "heading": "Memory architecture",
        "paragraphs": [
          "The Swift implementation separates domain contracts, canonical storage and cognitive runtime. I designed the memory system around evidence, entities, semantic consolidation, corrections and historical retrieval. Canonical records remain authoritative while vector indexes serve as rebuildable retrieval projections.",
          "The context-selection layer ranks explicit references, exact scope, active tasks and semantic similarity, then selects evidence within a bounded context budget. The knowledge bridge ingests Obsidian Markdown with source provenance and supports versioned export, keeping imported observations separate from explicitly adopted memory."
        ]
      },
      {
        "heading": "Local operation and voice",
        "paragraphs": [
          "I developed a local text interface, backup and restore, semantic-index rebuild and retrieval diagnostics. The documented local memory capacity profile covers 250,000 records.",
          "I also developed an experimental voice runtime with microphone capture, local whisper.cpp speech recognition, voice activity detection, turn detection, interruption handling and Apple speech output."
        ]
      },
      {
        "heading": "Design objective",
        "paragraphs": [
          "The aim is a personal computational assistant whose memory can be inspected, corrected and recovered independently of the underlying language model."
        ]
      }
    ],
    "sources": [
      {
        "label": "Memory coordinator",
        "href": "https://github.com/adithyakupad/jarvis/blob/main/Sources/CognitiveRuntime/MemoryCoordinator.swift"
      },
      {
        "label": "Context selection",
        "href": "https://github.com/adithyakupad/jarvis/blob/main/Sources/CognitiveRuntime/ContextSelection.swift"
      },
      {
        "label": "Knowledge bridge",
        "href": "https://github.com/adithyakupad/jarvis/blob/main/Sources/CognitiveRuntime/KnowledgeBridge.swift"
      },
      {
        "label": "Voice runtime",
        "href": "https://github.com/adithyakupad/jarvis/tree/main/Packages/VoiceRuntime"
      }
    ]
  }
};
