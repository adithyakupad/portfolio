export type EditorialProject={slug:string;title:string;description:string;meta?:string;github?:string;demo?:string;media?:{src:string;alt:string;kind?:"image"|"video"};published:boolean};
export const editorialProjects:EditorialProject[]=[
{slug:"proteinmod",title:"ProteinMod",description:"Investigating representation learning, prediction-head expressivity, and generalization across protein families.",github:"https://github.com/adithyakupad/proteinmod",media:{src:"/projects/ProteinMod.mp4",alt:"ProteinMod demonstration",kind:"video"},published:true},
{slug:"neuromancer",title:"NEUROMANCER",description:"Experiments in adaptive neural decoding under changing neural dynamics using simulated spiking neural populations.",github:"https://github.com/adithyakupad/neuromancer",published:true},
{slug:"limbo",title:"Project LIMBO",description:"Signal processing and machine learning for EMG-based prosthetic control at Georgia Tech.",published:true},
{slug:"instinct",title:"INSTINCT",meta:"HackGT",description:"A wearable sensory augmentation system using computer vision, predictive modeling, and directional haptic feedback.",demo:"https://youtu.be/ppUjg5_QX-s",published:true},
{slug:"lk-dfba",title:"LK-DFBA",description:"Computational modeling of metabolic systems using dynamic flux balance analysis.",github:"https://github.com/adithyakupad/lk-dfba",published:true},
{slug:"sod1",title:"SOD1",description:"Computational analysis scripts for local and global protein properties.",github:"https://github.com/adithyakupad/SOD1-localvglobal-scripts",published:true},
{slug:"jarvis",title:"JARVIS",description:"An independent personal assistant software project.",github:"https://github.com/adithyakupad/jarvis",published:true},
{slug:"cerebro",title:"CEREBRO",description:"Experiments in neural decoding.",github:"https://github.com/adithyakupad/cerebro",published:false}];
export const publicProjects=editorialProjects.filter(p=>p.published);