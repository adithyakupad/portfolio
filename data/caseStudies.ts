type Section={heading:string;paragraphs:string[];metrics?:{label:string;value:string}[]};
type Study={context:string;summary:string;sections:Section[];sources?:{label:string;href:string}[]};
export const caseStudies:Record<string,Study>={
 proteinmod:{
 context:"Independent research · Computational biology",
 summary:"A reproducible benchmark for protein mutation-effect prediction, designed to investigate when richer representations and more expressive models actually improve biological generalization.",
 sections:[
 {heading:"The question",paragraphs:["Predicting the consequences of amino-acid substitutions is important for understanding proteins and prioritizing experiments. A model that performs well on familiar sequences may fail when applied to a different protein or family. ProteinMod investigates this gap rather than treating within-dataset accuracy as sufficient evidence of generalization."]},
 {heading:"What I built",paragraphs:["The benchmark compares classical sequence models, frozen ESM-2 and ProteinMPNN representations, structural features, residue graph networks, cross-attention, and limited ESM-2 fine-tuning. The pipeline also includes assay-aware evaluation, uncertainty experiments and explicit controls for structural information.","The matched family benchmark distinguishes held-out variants, proteins and families. Models are evaluated on common cohorts and fixed roles, with correlations aggregated across proteins or families rather than pooling incompatible assay measurements."]},
 {heading:"Results",paragraphs:["On the documented M12 stability-effect ranking benchmark, eight domains across four Pfam families contribute 768 measured variants. Structural ridge and frozen ESM-2 ridge remain competitive with the more complex architectures in the held-out-family setting. Bidirectional cross-attention and last-block ESM-2 LoRA did not consistently improve transfer.","The M19 expanded ridge search also produced a negative result: validation-selected correlation was 0.1471 versus the historical unscaled ESM ridge result of 0.3449, on a reused development cohort. The project preserves unsuccessful experiments rather than retrospectively selecting only favorable outcomes."],metrics:[{label:"Structural ridge · held-out family Spearman",value:"0.4298"},{label:"Frozen ESM-2 ridge · held-out family Spearman",value:"0.4008"},{label:"Bidirectional cross-attention · held-out family Spearman",value:"0.3503"},{label:"Last-block ESM-2 LoRA · held-out family Spearman",value:"0.3426"}]},
 {heading:"Why it matters",paragraphs:["These experiments motivate a more careful study of the factors that constrain biological prediction, including representation quality, supervision, preprocessing and distribution shift. Model complexity alone is not a reliable substitute for rigorous comparisons.","The conclusions are restricted to the measured benchmark. Independent four-family confirmation remains blocked; these results do not establish a universal biological prediction advantage or prove fundamental non-identifiability."]}
 ],sources:[{label:"ProteinMod benchmark and qualification scope",href:"https://github.com/adithyakupad/proteinmod"},{label:"Matched family benchmark report",href:"https://github.com/adithyakupad/proteinmod/blob/main/benchmarks/m12/REPORT.md"},{label:"M19 controlled development report",href:"https://github.com/adithyakupad/proteinmod/blob/main/benchmarks/m19/REPORT.md"}]
 },
 neuromancer:{
 context:"Independent research · Computational neuroscience and control",
 summary:"An in-silico research platform for investigating stimulation-response identification, adaptive feedback, spiking plasticity and neural reservoir computation.",
 sections:[
 {heading:"The question",paragraphs:["A neural interface must operate on a biological system whose response can change over time. NEUROMANCER explores how simulated spiking networks respond to stimulation, whether their dynamics can be identified from observations, and whether adaptive feedback improves control."]},
 {heading:"What I built",paragraphs:["The qualified core uses Brian2 excitatory and inhibitory leaky integrate-and-fire networks with system identification using FIR, ARX and recursive least squares, and feedback through proportional-integral and model predictive control. Later experiments explore reward-modulated spike-timing-dependent plasticity and temporal decoding.","An experimental Cortical Labs SDK simulator adapter also provides a causal software stimulation-response loop. It is distinct from the independently qualified Brian2 core and is not a physical device integration."]},
 {heading:"Results",paragraphs:["In the preserved V1 tracking comparison, adaptive RLS-MPC improved on fixed MPC but did not outperform the simpler PI controller. The later SDK fixture demonstrated causal software execution but failed to improve tracking over its frozen no-pulse control. Plasticity and reservoir advantages remain inconclusive."],metrics:[{label:"PI cumulative tracking error",value:"11.46875 Hz·s"},{label:"Adaptive RLS-MPC cumulative tracking error",value:"13.12922 Hz·s"},{label:"Fixed MPC cumulative tracking error",value:"18.97781 Hz·s"}]},
 {heading:"Why it matters",paragraphs:["The work separates engineering feasibility from scientific benefit: a functioning closed loop does not establish that adaptation improves control. This distinction is essential when developing future neural interfaces.","All results are simulation-based. There has been no living-neuron or physical hardware execution, no hard-real-time guarantee, and the experimental SDK adapter remains reliability-unqualified."]}
 ],sources:[{label:"NEUROMANCER research repository",href:"https://github.com/adithyakupad/neuromancer"},{label:"V2 evidence ledger",href:"https://github.com/adithyakupad/neuromancer/blob/main/reports/V2_EVIDENCE_LEDGER.md"}]
 },
 limbo:{
 context:"Georgia Tech Medical Robotics Club · Software / DSP · Ongoing",
 summary:"Signal processing and machine learning for translating muscle activity into prosthetic control commands.",
 sections:[
 {heading:"The problem",paragraphs:["Electromyography measures electrical activity associated with muscle activation. Translating these signals into useful prosthetic commands requires a pipeline that can handle noisy and variable input while responding reliably to the user."]},
 {heading:"My contribution",paragraphs:["I work on the software and digital signal processing side of Project LIMBO at Georgia Tech Medical Robotics. The pipeline spans acquisition, filtering, normalization, feature representation and machine learning for control. My focus is the computational connection between muscle activity and a responsive prosthetic system."]},
 {heading:"Progress and significance",paragraphs:["The project is ongoing. The intended contribution is a more reliable signal-to-command pipeline that can support responsive prosthetic control. Quantitative performance and end-to-end validation results will be added when they are available and cleared to share."]}
 ]
 },
 instinct:{
 context:"HackGT 2026 · Collaborative engineering project",
 summary:"A wearable sensory augmentation system that monitors the environment outside a responder's immediate attention and conveys relevant physical risks through directional haptic feedback.",
 sections:[
 {heading:"The problem",paragraphs:["Emergency responders may need to concentrate on patient care while people and objects move around them. A visual notification can demand more of the same attention that is already occupied. INSTINCT explores whether directional tactile cues can communicate useful environmental information without requiring the responder to look away."]},
 {heading:"What we built",paragraphs:["We co-developed a camera-to-haptics prototype combining computer vision, person tracking, a physics-based temporal state estimator, task-conditioned attention logic, and a serial connection to wearable haptic hardware. Rather than inferring intent, the system estimates observable motion and possible physical conflict."]},
 {heading:"Results",paragraphs:["The project was demonstrated at HackGT. The prototype establishes a tangible example of converting environmental perception into directional sensory feedback. The public demo is linked above; it is not evidence of clinical effectiveness or validated field safety."]},
 {heading:"Why it matters",paragraphs:["INSTINCT explores sensory augmentation as a practical human-machine interface. The goal is not simply to detect more objects, but to deliver information in a form that is useful given the user's current task."]}
 ]
 },
 "lk-dfba":{
 context:"Computational biology · Open-source work",
 summary:"Work involving linear-kinetics dynamic flux balance analysis, a constraint-based framework for modeling metabolic concentrations and reaction fluxes over time.",
 sections:[
 {heading:"The problem",paragraphs:["Steady-state flux balance analysis describes feasible metabolic reaction fluxes under stoichiometric constraints. Modeling changing metabolite concentrations and regulatory interactions requires additional temporal structure. LK-DFBA introduces linear kinetic constraints to describe such dynamics."]},
 {heading:"The computational approach",paragraphs:["The existing MATLAB framework constructs a time-discretized optimization problem from a stoichiometric matrix, metabolite concentration bounds, flux bounds and kinetic interactions. Regulatory parameters describe concentration-dependent flux constraints and can be fitted to concentration and flux time-course data."]},
 {heading:"Scope and importance",paragraphs:["My interest in this work is how constrained optimization can be used to model biological dynamics in a computationally tractable way. The repository contains established upstream scientific code; I do not claim authorship of that framework. A detailed account of my specific contribution and its validation will be added once verified."]}
 ],sources:[{label:"LK-DFBA source repository",href:"https://github.com/adithyakupad/lk-dfba"},{label:"Simulation implementation",href:"https://github.com/adithyakupad/lk-dfba/blob/master/libLKDFBA/calcLKDFBA.m"}]
 },
 sod1:{
 context:"Independent computational protein analysis",
 summary:"A collection of analysis scripts for examining local structural perturbations and global properties of SOD1 variants.",
 sections:[
 {heading:"The question",paragraphs:["A protein mutation can affect the region around the substituted residue as well as broader structural or stability properties. This project investigates how local pocket changes can be characterized and compared with global measures across selected SOD1 variants."]},
 {heading:"What I built",paragraphs:["The scripts prepare protein structures, analyze fpocket outputs, match mutant pockets to wild-type pockets using centroid distance, and compute changes in pocket volume, score and druggability. The analysis compares wild type with variants including A4V, G93A and H46R.","Additional scripts compare local pocket-volume rankings with FoldX stability estimates and evaluate how extreme mutation-proximal pocket changes are relative to other detected pockets."]},
 {heading:"Results and limitations",paragraphs:["The repository provides the analysis workflow and ranking calculations. Numerical findings are not summarized here because the underlying output tables have not been verified for this case study. Pocket matching and predicted energetic changes are computational proxies, not direct evidence of a disease mechanism."]},
 {heading:"Why it matters",paragraphs:["Separating local structural perturbation from global stability can help frame more specific questions about mutation effects and identify hypotheses worth testing with better structural or experimental evidence."]}
 ],sources:[{label:"SOD1 analysis scripts",href:"https://github.com/adithyakupad/SOD1-localvglobal-scripts"}]
 },
 jarvis:{
 context:"Independent software engineering · macOS",
 summary:"A local-first personal knowledge and memory system that keeps authoritative information separate from replaceable language models and derived retrieval indexes.",
 sections:[
 {heading:"The problem",paragraphs:["A useful long-term assistant needs reliable memory, continuity and correction. Treating a language model or vector index as the sole authority makes it difficult to inspect what is stored, recover from errors or preserve the history of changing information."]},
 {heading:"What I built",paragraphs:["JARVIS uses an explicit canonical memory layer for evidence, people, projects and concepts, with source-backed consolidation, correction and historical retrieval. Derived semantic indexes are rebuildable, and models act as processors rather than as the authority over stored memory.","The current Swift implementation provides a local text interface, bounded context selection, an Obsidian bridge, backup and restore, and an experimental voice stack with local speech recognition, voice activity detection and interruption handling."]},
 {heading:"Results",paragraphs:["The local text and memory layer is qualified for its documented scope, including a bounded 250,000-record capacity profile. The voice layer remains experimental and has not completed human conversational qualification."],metrics:[{label:"Documented bounded local capacity profile",value:"250,000 records"}]},
 {heading:"Why it matters",paragraphs:["The architecture explores trustworthy personal computation through inspectable state, provenance and local control. It deliberately separates demonstrated local-memory capabilities from unqualified voice integration, autonomous tools and cross-device synchronization."]}
 ],sources:[{label:"JARVIS repository and scope",href:"https://github.com/adithyakupad/jarvis"},{label:"Local retrieval setup",href:"https://github.com/adithyakupad/jarvis/blob/main/docs/product/scalable-semantic-retrieval.md"}]
 }
};
