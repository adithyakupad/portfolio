export type Post={slug:string;title:string;category:string;date?:string;source?:string;video?:{src:string;poster?:string;alt:string};intro:string;sections:{paragraphs:string[];bullets?:string[]}[]};
export const posts:Post[]=[
{
  "slug": "better-representations-or-better-observations",
  "title": "Better representations or better biological observations?",
  "category": "Experiment",
  "date": "Dec 27, 2026",
  "source": "https://x.com/AdithyaUpad/status/2137377388346442157",
  "intro": "Day 34/365 of learning biocomputing.",
  "sections": [
    {
      "paragraphs": [
        "I'm starting to realize that daily posting isn't beneficial if I'm not creating something substantial, so for the last few days I've been working on my ProteinMod experiments.",
        "In my previous experiments, I looked at how model complexity, the amount of training data, and biological diversity affect generalization. This time, I wanted to see whether giving my models better representations of proteins would improve their ability to generalize.",
        "After 588 new model fits, adding sequence information to my structural representations yielded:"
      ],
      "bullets": [
        "Improvement in Spearman correlation: +0.0029",
        "My predefined improvement threshold: +0.05",
        "Improvement across 4 out of 8 test groups"
      ]
    },
    {
      "paragraphs": [
        "Interestingly, I also found that I could reduce my structural representation from 270 to 94 dimensions simply by removing repeated feature blocks.",
        "I then started looking into combining different types of experimental measurements. Out of 762 source entries, I couldn't establish a single dataset of complementary measurements that met all of my experimental criteria.",
        "After 23,076 new model fits across these experiments, I'm increasingly interested in the distinction between learning more from the data we already have and acquiring biological information that we don't already have.",
        "How much of the generalization problem in biological AI can be solved by developing better models, and how much requires us to rethink what we're measuring in the first place?",
        "I made this animation with AI assistance using Python, Matplotlib, and FFmpeg."
      ]
    }
  ],
  "video": {
    "src": "/projects/ProteinMod_E004_E005.mp4",
    "poster": "/projects/ProteinMod_E004_E005-poster.jpg",
    "alt": "ProteinMod E004 and E005 research animation: better representations and better biological observations (silent, 61 seconds)"
  }
},
{
  "slug": "what-biological-data-do-we-need",
  "title": "What biological data do we need?",
  "category": "Experiment",
  "date": "Dec 20, 2026",
  "source": "https://x.com/AdithyaUpad/status/2134868036569923705",
  "intro": "Day 33/365 of learning neuroprosthetics.",
  "sections": [
    {
      "paragraphs": [
        "I've realized that my interests are still just as broad as they were when I first started this series. So, I'm going back to calling this series \"biocomputing\".",
        "Anyways, since finishing finals, I've been continuing my experiments on biological generalization using ProteinMod.",
        "My previous experiments investigated measurement depth: how increasing the number of supervised observations affects generalization to unseen protein families. Now, I want to investigate biological breadth.",
        "At a fixed training budget, does exposing a model to more diverse biological systems improve its ability to generalize beyond the systems it has already seen?",
        "Today, I prepared a larger dataset consisting of:"
      ],
      "bullets": [
        "16 biological groups",
        "20 protein constructs",
        "1,280 experimentally measured variants",
        "270 structural features per variant"
      ]
    },
    {
      "paragraphs": [
        "I ran 437 checks for biological overlap between the training, validation, and test sets, all of which passed. I also repeated feature extraction for 192 variants and obtained identical results, bit-for-bit.",
        "My next experiment is going to be about whether increasing biological diversity improves our ability to learn transferable models, select transferable models, or both.",
        "Unfortunately, I didn't get to train new predictive models today, but today is still productive because I've established a foundation required to distinguish these possibilities.",
        "I'm increasingly interested in not just how much biological data we need, but what biological data we need."
      ]
    }
  ]
},
{
  "slug": "does-scaling-improve-biological-generalization-or-model-selection",
  "title": "Does scaling improve biological generalization or model selection?",
  "category": "Experiment",
  "date": "Dec 13, 2026",
  "source": "https://x.com/AdithyaUpad/status/2132309241742389390",
  "intro": "Continuing my experiments on biological generalization using ProteinMod, I wanted to understand whether the nonlinear advantage observed in my previous experiment would grow with more supervised training data.",
  "sections": [
    {
      "paragraphs": [
        "In the previous experiment, RBF kernel ridge outperformed linear ridge regression under one specific representation and preprocessing configuration: standardized structural features.",
        "After evaluating 15,744 candidate fits, increasing the training budget from 28 to 256 measurements yielded the following improvements in Spearman correlation on held-out protein families:"
      ],
      "bullets": [
        "Linear ridge: +0.0585",
        "RBF kernel ridge: +0.1582"
      ]
    },
    {
      "paragraphs": [
        "The nonlinear advantage grew by 0.0997, passing all of my predefined experimental criteria. However, when I held the hyperparameters fixed, the scaling direction reversed.",
        "I dug deeper into the existing predictions and compared the validation-selected models against the retrospectively best-performing candidates. The latter showed the following improvements over the same training-budget range:"
      ],
      "bullets": [
        "Linear ridge: +0.1836",
        "RBF kernel ridge: +0.1129"
      ]
    },
    {
      "paragraphs": [
        "These retrospective test-oracle candidates are diagnostic upper bounds within the evaluated candidate grid, not models that could have been selected prospectively using the held-out test labels.",
        "The apparent nonlinear scaling advantage was driven by changes in how effectively validation-based model selection identified candidates that would generalize, rather than disproportionately improving the best nonlinear candidates.",
        "This raises a pretty interesting distinction: learning a transferable biological model and knowing which learned model will actually transfer might be two separate problems.",
        "I'm curious how much this matters in neural decoding, where a model selected using data from one subject might not necessarily generalize well to another.",
        "I'm still working with a relatively small development cohort of four protein families, so there's a lot more to investigate. Next, I want to explore how scaling biological diversity affects both prediction and model selection."
      ]
    }
  ]
},
{slug:"does-nonlinearity-improve-protein-generalization",title:"Does nonlinearity improve generalization across protein families?",category:"Experiment",intro:"Following my conversation with Aadhav Thaniga, I've been revisiting ProteinMod to better understand why my models struggled to generalize across protein families.",sections:[
{paragraphs:["One of the first things Aadhav brought up was whether I was simply applying linear methods to an inherently nonlinear problem, so I decided to test that first.","I ran an experiment comparing ridge regression, RBF kernel ridge, XGBoost, and MLPs across matched protein representations and preprocessing conditions.","After 6,912 model fits, only one of the 12 primary comparisons met the predefined improvement criteria. Using standardized structural features:"],bullets:["Linear ridge: ρ = 0.2949","RBF kernel ridge: ρ = 0.3794"]},
{paragraphs:["That's an improvement of 0.0845 in Spearman correlation, with improvements across all four held-out protein families.","Nonlinearity clearly helped in this particular configuration, but it didn't consistently solve the broader generalization problem. Some of the MLP comparisons also remain inconclusive due to optimization issues.","The next thing I want to investigate is how we scale biological data. Suppose we have a budget of 4,000 protein mutation measurements. Would we be better off collecting 1,000 measurements across each of 4 protein families, or 100 measurements across each of 40 families?","My prediction is that the latter would generalize better to unseen families, while the former might perform better within known families.","I'd be particularly interested in whether this tradeoff carries over to neural decoding, where recording more data from existing subjects and recording from more subjects are two very different ways of scaling.","Still very preliminary, but I'm excited to investigate this further."]}
]},
{slug:"does-the-bitter-lesson-apply-to-biological-data",title:"Does the Bitter Lesson apply to biological data?",category:"Research note",date:"Dec 10, 2026",source:"https://x.com/AdithyaUpad/status/2130922527991967952",intro:"I had a pretty interesting conversation with my friend Aadhav Thaniga about whether the Bitter Lesson necessarily applies to neural data.",sections:[
{paragraphs:["One of his arguments was that paired neural and behavioral data is incredibly difficult to collect at scale. There's also a considerable amount of biological variability, which makes learning representations that generalize across individuals particularly difficult. Rather than relying on brute-force scaling, we might need to get better at learning latent representations that capture the underlying dynamics of biological systems.","This reminded me of some of the problems I ran into with one of my earlier projects, ProteinMod, where I explored different protein representations for mutation-effect prediction.","Across 768 experimentally measured variants from 8 protein domains and 4 protein families, I obtained the following Spearman correlations when holding out entire families:"],bullets:["Structural ridge regression: 0.430","Frozen ESM-2 + ridge: 0.401","Edge-aware GNN: 0.380","Bidirectional cross-attention: 0.350","ESM-2 LoRA: 0.343"]},
{paragraphs:["Despite experimenting with increasingly complex architectures, I struggled to improve upon relatively simple baselines.","I'm curious whether some of the ideas we discussed about neural representations could carry over to protein modeling, particularly when we're trying to infer biological behavior from limited observations.","Obviously, proteins and neural populations are very different systems, but I think there's an interesting question worth exploring here: How do we learn transferable representations of biological systems when we can only observe a fraction of their underlying dynamics?","I'm planning to revisit ProteinMod and experiment with some different approaches to representation learning and generalization."]}
]}];
