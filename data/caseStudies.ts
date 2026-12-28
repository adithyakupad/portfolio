type Section={heading:string;paragraphs:string[];metrics?:{label:string;value:string}[];video?:{src:string;poster?:string;alt:string}};
type Study={context:string;summary:string;sections:Section[];sources?:{label:string;href:string}[]};
export const caseStudies:Record<string,Study>={
  "proteinmod": {
    "context": "Independent research · Computational biology",
    "summary": "I developed ProteinMod to investigate protein mutation-effect prediction and why biological models struggle to generalize to unseen protein families. My experiments explore model expressivity, measurement depth, biological diversity, representation learning and the information contained in experimental observations.",
    "sections": [
      {
        "heading": "Representation and modeling",
        "paragraphs": [
          "I built a Python benchmarking pipeline that combines sequence-based representations with structural information. It compares one-hot ridge regression, frozen ESM-2 and ProteinMPNN embeddings, residue-level graph neural networks, bidirectional cross-attention and ESM-2 LoRA. The graph implementation uses residue and edge features for message passing, while the hybrid regressor masks padded mutation positions during attention.",
          "I organized the experiments around variant-, protein- and family-held-out splits. The family runner records model selection, fixed seeds, predictions and per-family correlations; the ridge geometry experiments isolate the effects of preprocessing and regularization. The pipeline also covers assay metadata, stability/function multitask learning and uncertainty calibration."
        ]
      },
      {
        "heading": "Initial results: representation and generalization",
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
        "heading": "E001: Does nonlinearity improve family-held-out generalization?",
        "paragraphs": [
          "After finding that increasingly complex protein architectures did not reliably outperform simple linear baselines, I wanted to test whether limited prediction-head expressivity was the bottleneck. I compared linear ridge, RBF kernel ridge, XGBoost and multilayer perceptrons across matched representations and preprocessing conditions.",
          "Across 6,912 model fits, only one of the 12 primary comparisons passed my predefined improvement criteria. With standardized structural features, RBF kernel ridge improved held-out-family Spearman correlation by 0.0845 over linear ridge, with improvement across all four held-out families.",
          "Nonlinearity helped in this specific configuration, but it was not a general solution to the transfer problem. Some MLP comparisons also remained inconclusive because of optimization difficulties."
        ],
        "metrics": [
          {
            "label": "Linear ridge · standardized structural features",
            "value": "ρ = 0.2949"
          },
          {
            "label": "RBF kernel ridge · standardized structural features",
            "value": "ρ = 0.3794"
          },
          {
            "label": "Nonlinear advantage",
            "value": "+0.0845"
          }
        ]
      },
      {
        "heading": "E002A: Scaling supervised measurement depth",
        "paragraphs": [
          "I next investigated whether the nonlinear advantage increased with more supervised mutation-effect measurements. The experiment evaluated 15,744 candidate fits (14,976 new fits and 768 reused candidates). The primary comparison used standardized structural features and measured the performance of validation-selected linear ridge and RBF kernel ridge models on held-out families as the training budget increased from 28 to 256 measurements.",
          "Over that range, the selected nonlinear model improved more than the selected linear model. The difference in their gains was +0.0997 in Spearman correlation, meeting all predefined experimental criteria. However, fixing the hyperparameters reversed the direction of the scaling effect, suggesting that validation-based model selection was an important part of the result."
        ],
        "metrics": [
          {
            "label": "Linear ridge · Δρ, 28 to 256 measurements",
            "value": "+0.0585"
          },
          {
            "label": "RBF kernel ridge · Δρ, 28 to 256 measurements",
            "value": "+0.1582"
          },
          {
            "label": "Growth in nonlinear advantage · validation-selected",
            "value": "+0.0997"
          }
        ]
      },
      {
        "heading": "E002A-D1: Separating prediction from model selection",
        "paragraphs": [
          "To understand the reversal, I reanalyzed the existing predictions and compared validation-selected models with the best retrospective test-performing candidate for each head and training budget. This retrospective oracle is a diagnostic bound within the evaluated grid, not a model-selection method available before observing held-out test outcomes.",
          "The best linear candidates actually improved more than the best nonlinear candidates. The apparent nonlinear scaling advantage in the validation-selected results came from changes in how effectively validation identified candidates that would transfer, rather than disproportionately improving the best nonlinear candidates.",
          "This distinction is important for biological AI: learning models capable of transferring to an unseen biological system and reliably identifying which model will transfer are not necessarily the same problem. The findings are preliminary and come from a small development cohort of four protein families."
        ],
        "metrics": [
          {
            "label": "Retrospective best linear ridge · Δρ",
            "value": "+0.1836"
          },
          {
            "label": "Retrospective best RBF kernel ridge · Δρ",
            "value": "+0.1129"
          }
        ]
      },
      {
        "heading": "E003: Preparing to test biological breadth",
        "paragraphs": [
          "Building on the distinction between learning and selecting transferable models, I began investigating biological breadth: whether more diverse biological systems improve transfer when the total number of supervised observations is held fixed.",
          "I prepared an expanded dataset of 1,280 experimentally measured variants across 16 biological groups and 20 protein constructs, with 270 structural features per variant. All 437 checks for biological overlap between training, validation and test partitions passed. Repeating feature extraction for 192 variants produced bit-for-bit identical results.",
          "This stage established the dataset and reproducibility checks required to distinguish improvements in predictive transfer from improvements in validation-based model selection. No new predictive models were trained at this stage; the dataset-preparation results do not establish a generalization benefit."
        ],
        "metrics": [
          {
            "label": "Biological groups",
            "value": "16"
          },
          {
            "label": "Protein constructs",
            "value": "20"
          },
          {
            "label": "Experimentally measured variants",
            "value": "1,280"
          },
          {
            "label": "Structural features per variant",
            "value": "270"
          },
          {
            "label": "Biological overlap checks passed",
            "value": "437 / 437"
          },
          {
            "label": "Variants with bit-for-bit feature reproduction",
            "value": "192"
          }
        ]
      },
      {
        "heading": "E003A and E003B: Testing biological breadth",
        "paragraphs": [
          "After preparing the expanded cohort, I investigated whether increasing biological breadth at a fixed measurement budget improved generalization to unseen groups. I also investigated whether increasing the diversity of the validation data improved model selection.",
          "The observed gains were modest, and neither experiment met the predefined practical improvement criteria. Biological diversity remains a variable worth investigating, but these results do not establish a meaningful improvement in transfer under the tested configurations."
        ]
      },
      {
        "heading": "E004: Does representation enrichment improve generalization?",
        "paragraphs": [
          "I tested whether adding sequence-context information to structural protein representations improved generalization to unseen protein families. Across 588 new fits and 660 candidate evaluations, the primary improvement in mean held-out-group Spearman correlation was +0.002894, below the predefined threshold of +0.05. Four of eight evaluation groups improved, the leave-one-group-out gate failed, and all ten independent verification refits passed.",
          "The tested enrichment did not demonstrate a meaningful practical improvement. I also found that removing repeated feature blocks reduced the 270-dimensional structural representation to 94 dimensions, a 65.2% reduction without losing the information in those repeated blocks. Other duplicate columns remain. Removing repeated inputs can change effective ridge regularization even when their information content is unchanged."
        ],
        "metrics": [
          {
            "label": "New candidate fits",
            "value": "588"
          },
          {
            "label": "Total candidate evaluations",
            "value": "660"
          },
          {
            "label": "Primary improvement in Spearman correlation",
            "value": "+0.002894"
          },
          {
            "label": "Predefined practical improvement threshold",
            "value": "+0.05"
          },
          {
            "label": "Evaluation groups improved",
            "value": "4 / 8"
          },
          {
            "label": "Independent verification refits passed",
            "value": "10 / 10"
          },
          {
            "label": "Structural dimensions after removing repeated blocks",
            "value": "270 → 94"
          }
        ]
      },
      {
        "heading": "E005: Acquiring complementary biological observations",
        "paragraphs": [
          "I then explored whether independently measured biological properties could provide complementary information. From 762 chemical-shift-derived source entries, I identified 30 region-level matches and 11 provisional matched constructs, but no complete experimental construct matches or certified complementary measurement cohorts.",
          "A major challenge was matching the same protein constructs, molecular backgrounds, experimental conditions, residue ranges and physical properties across datasets. Having more data does not necessarily mean having more compatible biological information.",
          "The matched-data qualification remains blocked; these findings do not establish that essential biological information is missing. They motivate investigating which measurements could actually improve generalization."
        ],
        "metrics": [
          {
            "label": "Source entries reviewed",
            "value": "762"
          },
          {
            "label": "Region-level matches",
            "value": "30"
          },
          {
            "label": "Provisional matched constructs",
            "value": "11"
          },
          {
            "label": "Complete experimental construct matches",
            "value": "0"
          },
          {
            "label": "Certified complementary measurement cohorts",
            "value": "0"
          }
        ],
        "video": {
          "src": "/projects/ProteinMod_E004_E005.mp4",
          "poster": "/projects/ProteinMod_E004_E005-poster.jpg",
          "alt": "ProteinMod E004 and E005 research animation: better representations and better biological observations (silent, 61 seconds)"
        }
      },
      {
        "heading": "Research direction",
        "paragraphs": [
          "Across E001 through E004A, I completed 23,076 new candidate fits, excluding reused candidates and independent verification refits. These experiments investigated different questions and endpoints, not a single interchangeable performance metric.",
          "I'm increasingly interested in the distinction between learning more from the biological data we already have and acquiring biological information that we don't already have. How much progress in biological AI will come from developing better models, and how much requires us to rethink what we should be measuring in the first place? This remains an open research question."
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
      },
      {
        "label": "E001 · Nonlinearity and family-held-out generalization",
        "href": "/writing/does-nonlinearity-improve-protein-generalization"
      },
      {
        "label": "E002A and E002A-D1 · Measurement depth and model selection",
        "href": "/writing/does-scaling-improve-biological-generalization-or-model-selection"
      },
      {
        "label": "E003 · Biological breadth dataset preparation",
        "href": "/writing/what-biological-data-do-we-need"
      },
      {
        "label": "E004 and E005 · Better representations or better biological observations?",
        "href": "/writing/better-representations-or-better-observations"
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
    "context": "HackGT 13 · September 2026 · Collaborative engineering",
    "summary": "I built INSTINCT with Aadhav Thaniga to give EMTs an extra sense when their attention is occupied by patient care: a rear-facing computer vision wearable that predicts approaching physical conflicts and communicates them through directional haptics.",
    "sections": [
      {
        "heading": "Inspiration",
        "paragraphs": [
          "Violence against emergency medical personnel is a serious occupational hazard. A survey of 490 EMS responders cited by the U.S. Fire Administration found that 61% had experienced assault at work. Our experiences in clinical settings helped motivate us to build something that could protect a responder without pulling their eyes away from the patient.",
          "When an EMT is focused on a patient, relying on instinct alone may not be enough. We wanted to augment that instinct with a lightweight wearable that monitors the space behind them, anticipates potential physical interference and provides a directional tactile warning."
        ]
      },
      {
        "heading": "How we built it",
        "paragraphs": [
          "Our pipeline went from a rear-facing camera to YOLO person detection, ByteTrack multi-object tracking, a physics-based world model, a task-aware attention policy and finally directional haptics.",
          "Rather than train another model with limited data and compute, we chose an interpretable predictive estimator. Aadhav developed the world model using the apparent growth of a person's bounding box over a half-second interval. Writing h for bounding-box height, we estimate the looming rate r = d(ln h)/dt, then time to contact as τ = max(0, 1/r − (t − t̄)), where t̄ is the mean timestamp of the fitting window. Looming alone cannot distinguish a collision from a close pass. Using estimated depth Z, bearing θ and bearing rate θ̇, the model estimates lateral miss distance as m = Zθ̇τ/cos²θ.",
          "The policy combines evidence of an approach, its urgency and the predicted physical conflict into a bounded risk score. It compares that risk with the interruption cost of the responder's current task; CPR has the highest cost. The model predicts physical interference, not aggression or intent."
        ]
      },
      {
        "heading": "My contribution",
        "paragraphs": [
          "I implemented the initial camera acquisition, YOLO detection and ByteTrack tracking components and owned the hardware and haptics integration. I worked on ESP32 firmware, directional actuator control, the host-to-device serial bridge, the READY handshake and manual task-state selection for assessment and CPR. I helped integrate and test the perception-to-haptics loop, including a bench setup with two independently addressable I²C vibration actuators on one ESP32.",
          "My wearable hardware responsibilities included soldering, strain relief and jacket mounting. For a subsequent iteration, my research focus was to replace manual task selection with front-facing activity recognition, allowing the system to estimate interruption cost from what the responder was doing. That capability was not part of the completed demonstration."
        ]
      },
      {
        "heading": "Challenges and demonstration",
        "paragraphs": [
          "Monocular depth estimation remained a limitation: when a person's feet leave the camera frame, apparent width becomes an unreliable proxy for distance, and arm motion can produce false approach evidence. We documented these failure cases.",
          "We verified the live camera-to-actuator pipeline on the bench, including tracking, approach-triggered vibration and manual task selection. After the wearable haptics failed late in the hackathon, we switched to three phones for the final demonstration: one rear camera and two directional vibration outputs. Because the prediction pipeline emitted a simple LEFT, RIGHT or NONE command, we could change the output hardware without rewriting the estimator. Campus networking was another obstacle, addressed by configuring the Raspberry Pi as an access point."
        ]
      },
      {
        "heading": "What I learned",
        "paragraphs": [
          "The difficult part was not simply detecting people, but deciding when a warning was justified. This project showed me the value of interpretable physics-based models when training data are scarce, of well-defined interfaces between prediction and hardware, and of recording reproducible test cases rather than relying entirely on live demonstrations."
        ]
      }
    ],
    "sources": [
      {
        "label": "HackGT 13 submission · Devpost",
        "href": "https://devpost.com/software/instinct-ycja5v"
      },
      {
        "label": "Project demonstration",
        "href": "https://youtu.be/ppUjg5_QX-s"
      },
      {
        "label": "U.S. Fire Administration · Mitigation of Occupational Violence to Firefighters and EMS Responders",
        "href": "https://www.usfa.fema.gov/downloads/pdf/publications/mitigation_of_occupational_violence.pdf"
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
