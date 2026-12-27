export type PricingProvider =
  | "RunPod"
  | "Lambda"
  | "CoreWeave"
  | "Modal"
  | "AWS (EC2 Reference)"
  | "GCP (Compute Engine Reference)";

export type ProviderCategory = "specialist" | "hyperscaler";

export type GpuProfileSlug =
  | "h200"
  | "h100"
  | "a100"
  | "l40s"
  | "rtx-a6000"
  | "rtx-4090";

export type GpuSlug = GpuProfileSlug | "rtx-3090";

export type PricingIndexEntry = {
  provider: PricingProvider;
  category: ProviderCategory;
  gpuSlug: GpuSlug;
  product: string;
  gpu: string;
  vramGb: number;
  priceUsdPerGpuHour: number;
  billing: string;
  sourceUrl: string;
  sourceUpdated: string;
};

export type GpuProfile = {
  slug: GpuProfileSlug;
  name: string;
  shortName: string;
  architecture: string;
  vram: string;
  memoryBandwidth: string;
  interconnect: string;
  summary: string;
  typicalWorkloads: string[];
  seoTitle: string;
  seoDescription: string;
  faqs: Array<{ q: string; a: string }>;
};

export const PRICING_INDEX_AS_OF = "2026-10-19";

export const GPU_PRICING_INDEX: PricingIndexEntry[] = [
  // H200 SXM (141 GB)
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "h200",
    product: "Pod · Secure Cloud",
    gpu: "H200 SXM",
    vramGb: 141,
    priceUsdPerGpuHour: 3.59,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Lambda",
    category: "specialist",
    gpuSlug: "h200",
    product: "8× H200 SXM (per GPU)",
    gpu: "H200 SXM",
    vramGb: 141,
    priceUsdPerGpuHour: 3.79,
    billing: "Pay by the minute",
    sourceUrl: "https://lambda.ai/instances",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Modal",
    category: "specialist",
    gpuSlug: "h200",
    product: "Serverless GPU container",
    gpu: "H200 SXM",
    vramGb: 141,
    priceUsdPerGpuHour: 4.54,
    billing: "Per-second billing",
    sourceUrl: "https://modal.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "CoreWeave",
    category: "specialist",
    gpuSlug: "h200",
    product: "Classic / On-Demand",
    gpu: "H200 SXM",
    vramGb: 141,
    priceUsdPerGpuHour: 6.31,
    billing: "On demand",
    sourceUrl: "https://www.coreweave.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "AWS (EC2 Reference)",
    category: "hyperscaler",
    gpuSlug: "h200",
    product: "p5en.48xlarge (8× GPU, per GPU)",
    gpu: "H200 SXM",
    vramGb: 141,
    priceUsdPerGpuHour: 7.91,
    billing: "On demand (us-east-1)",
    sourceUrl: "https://aws.amazon.com/ec2/pricing/on-demand/",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "GCP (Compute Engine Reference)",
    category: "hyperscaler",
    gpuSlug: "h200",
    product: "a3-ultragpu-8g (8× GPU, per GPU)",
    gpu: "H200 SXM",
    vramGb: 141,
    priceUsdPerGpuHour: 10.48,
    billing: "On demand (us-central1)",
    sourceUrl: "https://cloud.google.com/compute/gpus-pricing",
    sourceUpdated: "2026-10-19",
  },

  // H100 (80 GB)
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "h100",
    product: "Pod · Community Cloud",
    gpu: "H100 PCIe",
    vramGb: 80,
    priceUsdPerGpuHour: 2.39,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Lambda",
    category: "specialist",
    gpuSlug: "h100",
    product: "1× GPU instance",
    gpu: "H100 PCIe",
    vramGb: 80,
    priceUsdPerGpuHour: 2.49,
    billing: "Pay by the minute",
    sourceUrl: "https://lambda.ai/instances",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "h100",
    product: "Pod · Secure Cloud",
    gpu: "H100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 2.69,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Lambda",
    category: "specialist",
    gpuSlug: "h100",
    product: "8× H100 SXM (per GPU)",
    gpu: "H100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 2.99,
    billing: "Pay by the minute",
    sourceUrl: "https://lambda.ai/instances",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Modal",
    category: "specialist",
    gpuSlug: "h100",
    product: "Serverless GPU container",
    gpu: "H100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 3.95,
    billing: "Per-second billing",
    sourceUrl: "https://modal.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "CoreWeave",
    category: "specialist",
    gpuSlug: "h100",
    product: "Classic / On-Demand",
    gpu: "H100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 4.76,
    billing: "On demand",
    sourceUrl: "https://www.coreweave.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "AWS (EC2 Reference)",
    category: "hyperscaler",
    gpuSlug: "h100",
    product: "p5.48xlarge (8× GPU, per GPU)",
    gpu: "H100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 6.88,
    billing: "On demand (us-east-1)",
    sourceUrl: "https://aws.amazon.com/ec2/pricing/on-demand/",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "GCP (Compute Engine Reference)",
    category: "hyperscaler",
    gpuSlug: "h100",
    product: "a3-highgpu-8g (8× GPU, per GPU)",
    gpu: "H100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 11.06,
    billing: "On demand (us-central1)",
    sourceUrl: "https://cloud.google.com/compute/gpus-pricing",
    sourceUpdated: "2026-10-19",
  },

  // A100 (40 GB & 80 GB)
  {
    provider: "Lambda",
    category: "specialist",
    gpuSlug: "a100",
    product: "1× GPU instance",
    gpu: "A100 PCIe",
    vramGb: 40,
    priceUsdPerGpuHour: 1.29,
    billing: "Pay by the minute",
    sourceUrl: "https://lambda.ai/instances",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "a100",
    product: "Pod · Community Cloud",
    gpu: "A100 PCIe",
    vramGb: 80,
    priceUsdPerGpuHour: 1.39,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "a100",
    product: "Pod · Secure Cloud",
    gpu: "A100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 1.64,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Lambda",
    category: "specialist",
    gpuSlug: "a100",
    product: "8× A100 SXM (per GPU)",
    gpu: "A100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 1.79,
    billing: "Pay by the minute",
    sourceUrl: "https://lambda.ai/instances",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Modal",
    category: "specialist",
    gpuSlug: "a100",
    product: "Serverless GPU container",
    gpu: "A100 PCIe",
    vramGb: 40,
    priceUsdPerGpuHour: 2.1,
    billing: "Per-second billing",
    sourceUrl: "https://modal.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Modal",
    category: "specialist",
    gpuSlug: "a100",
    product: "Serverless GPU container",
    gpu: "A100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 2.5,
    billing: "Per-second billing",
    sourceUrl: "https://modal.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "CoreWeave",
    category: "specialist",
    gpuSlug: "a100",
    product: "Classic / On-Demand",
    gpu: "A100 PCIe",
    vramGb: 80,
    priceUsdPerGpuHour: 2.7,
    billing: "On demand",
    sourceUrl: "https://www.coreweave.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "GCP (Compute Engine Reference)",
    category: "hyperscaler",
    gpuSlug: "a100",
    product: "a2-ultragpu-1g (1× GPU)",
    gpu: "A100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 5.07,
    billing: "On demand (us-central1)",
    sourceUrl: "https://cloud.google.com/compute/gpus-pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "AWS (EC2 Reference)",
    category: "hyperscaler",
    gpuSlug: "a100",
    product: "p4de.24xlarge (8× GPU, per GPU)",
    gpu: "A100 SXM",
    vramGb: 80,
    priceUsdPerGpuHour: 5.12,
    billing: "On demand (us-east-1)",
    sourceUrl: "https://aws.amazon.com/ec2/pricing/on-demand/",
    sourceUpdated: "2026-10-19",
  },

  // L40S (48 GB)
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "l40s",
    product: "Pod · Community Cloud",
    gpu: "L40S",
    vramGb: 48,
    priceUsdPerGpuHour: 0.79,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "AWS (EC2 Reference)",
    category: "hyperscaler",
    gpuSlug: "l40s",
    product: "g6e.xlarge (1× GPU)",
    gpu: "L40S",
    vramGb: 48,
    priceUsdPerGpuHour: 1.86,
    billing: "On demand (us-east-1)",
    sourceUrl: "https://aws.amazon.com/ec2/pricing/on-demand/",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Modal",
    category: "specialist",
    gpuSlug: "l40s",
    product: "Serverless GPU container",
    gpu: "L40S",
    vramGb: 48,
    priceUsdPerGpuHour: 1.95,
    billing: "Per-second billing",
    sourceUrl: "https://modal.com/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "CoreWeave",
    category: "specialist",
    gpuSlug: "l40s",
    product: "Classic / On-Demand",
    gpu: "L40S",
    vramGb: 48,
    priceUsdPerGpuHour: 2.25,
    billing: "On demand",
    sourceUrl: "https://www.coreweave.com/pricing",
    sourceUpdated: "2026-10-19",
  },

  // RTX A6000 (48 GB)
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "rtx-a6000",
    product: "Pod · Community Cloud",
    gpu: "RTX A6000",
    vramGb: 48,
    priceUsdPerGpuHour: 0.49,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "Lambda",
    category: "specialist",
    gpuSlug: "rtx-a6000",
    product: "1× GPU instance",
    gpu: "RTX A6000",
    vramGb: 48,
    priceUsdPerGpuHour: 0.8,
    billing: "Pay by the minute",
    sourceUrl: "https://lambda.ai/instances",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "CoreWeave",
    category: "specialist",
    gpuSlug: "rtx-a6000",
    product: "Classic / On-Demand",
    gpu: "RTX A6000",
    vramGb: 48,
    priceUsdPerGpuHour: 1.28,
    billing: "On demand",
    sourceUrl: "https://www.coreweave.com/pricing",
    sourceUpdated: "2026-10-19",
  },

  // RTX 4090 (24 GB)
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "rtx-4090",
    product: "Pod · Community Cloud",
    gpu: "RTX 4090",
    vramGb: 24,
    priceUsdPerGpuHour: 0.59,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "rtx-4090",
    product: "Pod · Secure Cloud",
    gpu: "RTX 4090",
    vramGb: 24,
    priceUsdPerGpuHour: 0.69,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },

  // RTX 3090 (24 GB)
  {
    provider: "RunPod",
    category: "specialist",
    gpuSlug: "rtx-3090",
    product: "Pod · Community Cloud",
    gpu: "RTX 3090",
    vramGb: 24,
    priceUsdPerGpuHour: 0.44,
    billing: "On demand",
    sourceUrl: "https://www.runpod.io/pricing",
    sourceUpdated: "2026-10-19",
  },
];

export const GPU_PROFILES: GpuProfile[] = [
  {
    slug: "h200",
    name: "NVIDIA H200 SXM",
    shortName: "H200",
    architecture: "Hopper (HBM3e)",
    vram: "141 GB HBM3e",
    memoryBandwidth: "4.8 TB/s",
    interconnect: "NVLink 900 GB/s (SXM5)",
    summary:
      "Flagship 141 GB HBM3e Hopper accelerator built for memory-bound 70B–405B LLM inference, high-context KV caches, and large-scale FP8 training.",
    typicalWorkloads: [
      "Single-GPU 70B+ FP8 / BF16 LLM serving with long context windows",
      "Multi-node distributed pre-training and RLHF post-training",
      "High-throughput batch inference where HBM bandwidth is the bottleneck",
    ],
    seoTitle: "NVIDIA H200 Cloud Pricing (2026): $/hr Comparison & Cost Calculator | ComputeHub",
    seoDescription:
      "Compare 2026 NVIDIA H200 SXM (141GB HBM3e) cloud GPU hourly pricing across RunPod, Lambda, Modal, CoreWeave, AWS, and GCP. Calculate monthly H200 cluster costs.",
    faqs: [
      {
        q: "How much does an NVIDIA H200 cost per hour in the cloud?",
        a: "Specialist GPU clouds list on-demand NVIDIA H200 SXM (141 GB) instances from $3.59 to $6.31 per GPU-hour, whereas hyperscaler on-demand reference rates on AWS and GCP range from $7.91 to $10.48 per GPU-hour.",
      },
      {
        q: "When is H200 worth the premium over H100?",
        a: "H200 offers 76% more VRAM (141 GB vs 80 GB) and 43% higher memory bandwidth (4.8 TB/s vs 3.35 TB/s). For 70B+ model inference or large KV caches that would otherwise require 2× H100 GPUs, a single H200 often lowers total cost per token.",
      },
      {
        q: "Can I rent a single H200 or only 8× H200 nodes?",
        a: "RunPod and Modal offer single-GPU H200 rentals on demand, while Lambda, AWS (p5en.48xlarge), and GCP (a3-ultragpu-8g) typically provision H200s in 8× SXM nodes.",
      },
    ],
  },
  {
    slug: "h100",
    name: "NVIDIA H100 (SXM & PCIe)",
    shortName: "H100",
    architecture: "Hopper (HBM3)",
    vram: "80 GB HBM3",
    memoryBandwidth: "3.35 TB/s (SXM) / 2.0 TB/s (PCIe)",
    interconnect: "NVLink 900 GB/s (SXM) / PCIe Gen5",
    summary:
      "The industry workhorse for FP8 Transformer training and high-throughput LLM serving, widely available across both specialist GPU clouds and hyperscalers.",
    typicalWorkloads: [
      "Full-parameter fine-tuning and LoRA/QLoRA on 8B–70B models",
      "Production vLLM / TensorRT-LLM serving with FP8 quantization",
      "Multi-GPU 8× SXM training clusters with InfiniBand or RoCE",
    ],
    seoTitle: "NVIDIA H100 Cloud Pricing (2026): SXM & PCIe $/hr Comparison | ComputeHub",
    seoDescription:
      "Compare 2026 NVIDIA H100 80GB SXM and PCIe cloud pricing per GPU-hour across RunPod, Lambda, Modal, CoreWeave, AWS EC2, and GCP. Includes interactive cost calculator.",
    faqs: [
      {
        q: "What is the cheapest cloud provider for an NVIDIA H100 in 2026?",
        a: "In our verified 2026 snapshot, specialist clouds start at $2.39/hr for H100 PCIe on RunPod and $2.49/hr on Lambda, while H100 SXM starts at $2.69/hr on RunPod — over 60% below AWS and GCP on-demand list prices.",
      },
      {
        q: "What is the difference between H100 PCIe and H100 SXM pricing?",
        a: "H100 SXM typically carries a $0.30–$0.50/GPU-hour premium over H100 PCIe on specialist clouds in exchange for higher TDP (700W vs 350W), faster HBM3 bandwidth (3.35 TB/s vs 2.0 TB/s), and 900 GB/s NVLink.",
      },
      {
        q: "How much does an 8× H100 server cost per month?",
        a: "Running an 8× H100 SXM node 24/7 (720 hours/month) costs roughly $15,494–$17,222/month on specialist clouds like RunPod or Lambda, compared to $39,629+/month on AWS on-demand.",
      },
    ],
  },
  {
    slug: "a100",
    name: "NVIDIA A100 (80GB & 40GB)",
    shortName: "A100",
    architecture: "Ampere (HBM2e)",
    vram: "80 GB / 40 GB HBM2e",
    memoryBandwidth: "2.0 TB/s (80GB SXM) / 1.55 TB/s (40GB)",
    interconnect: "NVLink 600 GB/s (SXM) / PCIe Gen4",
    summary:
      "Proven datacenter GPU offering mature CUDA ecosystem support and strong price-to-VRAM economics for fine-tuning, embeddings, and steady inference.",
    typicalWorkloads: [
      "BF16 fine-tuning for 7B–32B open-weight models",
      "High-batch embedding generation, Whisper audio, and multimodal pipelines",
      "Cost-sensitive 24/7 inference when FP8 Transformer Engine is not required",
    ],
    seoTitle: "NVIDIA A100 Cloud Pricing (2026): 80GB & 40GB $/hr Comparison | ComputeHub",
    seoDescription:
      "Compare 2026 NVIDIA A100 80GB and 40GB cloud GPU prices across RunPod, Lambda, Modal, CoreWeave, AWS, and GCP. Estimate monthly A100 server costs.",
    faqs: [
      {
        q: "How much does an NVIDIA A100 80GB cost per hour in 2026?",
        a: "Verified specialist cloud rates for A100 80GB range from $1.39/hr (RunPod Community PCIe) to $2.70/hr (CoreWeave), while AWS p4de and GCP a2-ultra on-demand baselines sit near $5.07–$5.12/GPU-hour.",
      },
      {
        q: "Should I rent an A100 40GB or A100 80GB?",
        a: "Choose A100 40GB ($1.29/hr on Lambda) if your model weights and activations fit comfortably under 35 GB. Choose A100 80GB when serving 30B–70B quantized models or running larger batch sizes without tensor parallelism.",
      },
      {
        q: "How does A100 compare to H100 on cost efficiency?",
        a: "A100 instances cost roughly 35%–45% less per hour than H100 instances, making A100 attractive for memory-bound or legacy FP16/BF16 workloads, though H100 often wins on raw FP8 training throughput per dollar.",
      },
    ],
  },
  {
    slug: "l40s",
    name: "NVIDIA L40S",
    shortName: "L40S",
    architecture: "Ada Lovelace (GDDR6 ECC)",
    vram: "48 GB GDDR6 ECC",
    memoryBandwidth: "864 GB/s",
    interconnect: "PCIe Gen4",
    summary:
      "Versatile 48 GB Ada Lovelace datacenter GPU excelling at image/video generation, 3D rendering, and mid-size FP8 LLM inference without HBM pricing.",
    typicalWorkloads: [
      "Diffusion image and video generation (Flux, SDXL, Wan, CogVideoX)",
      "8B–32B LLM inference with FP8 support and 48 GB VRAM headroom",
      "3D graphics rendering, Omniverse, and multimodal vision models",
    ],
    seoTitle: "NVIDIA L40S Cloud Pricing (2026): 48GB $/hr Comparison & Calculator | ComputeHub",
    seoDescription:
      "Compare 2026 NVIDIA L40S 48GB cloud GPU pricing per hour across RunPod, AWS EC2 (g6e), Modal, and CoreWeave with monthly cost estimates.",
    faqs: [
      {
        q: "How much does an NVIDIA L40S cost per hour in the cloud?",
        a: "On-demand L40S 48 GB pricing starts at $0.79/hr on RunPod, $1.86/hr on AWS EC2 g6e.xlarge, $1.95/hr on Modal serverless, and $2.25/hr on CoreWeave.",
      },
      {
        q: "How does L40S compare to RTX A6000 and A100?",
        a: "Compared to RTX A6000 (also 48 GB), L40S adds Ada Lovelace FP8 Tensor Cores and much faster compute throughput. Compared to A100 80GB, L40S has less VRAM and lower memory bandwidth but costs significantly less per hour.",
      },
      {
        q: "Is L40S good for Stable Diffusion and video generation?",
        a: "Yes. With 48 GB of ECC VRAM and strong FP16/FP8 Ada performance, L40S is one of the best price-performance datacenter GPUs for high-resolution image and video diffusion pipelines.",
      },
    ],
  },
  {
    slug: "rtx-a6000",
    name: "NVIDIA RTX A6000",
    shortName: "RTX A6000",
    architecture: "Ampere (GDDR6 ECC)",
    vram: "48 GB GDDR6 ECC",
    memoryBandwidth: "768 GB/s",
    interconnect: "PCIe Gen4 / NVLink Bridge",
    summary:
      "Budget-friendly 48 GB workstation GPU widely available on specialist clouds for LoRA fine-tuning, quantized 32B–70B inference, and 3D visualization.",
    typicalWorkloads: [
      "Low-cost 48 GB VRAM development environments and Jupyter notebooks",
      "QLoRA fine-tuning and 4-bit quantized 32B–70B model serving",
      "Blender, Unreal, and scientific visualization workloads",
    ],
    seoTitle: "NVIDIA RTX A6000 Cloud Pricing (2026): 48GB $/hr Comparison | ComputeHub",
    seoDescription:
      "Compare 2026 NVIDIA RTX A6000 48GB cloud pricing across RunPod, Lambda, and CoreWeave. Calculate monthly workstation GPU server costs.",
    faqs: [
      {
        q: "How much does an NVIDIA RTX A6000 cost to rent per hour?",
        a: "Verified specialist clouds list RTX A6000 (48 GB) from $0.49/hr on RunPod and $0.80/hr on Lambda up to $1.28/hr on CoreWeave.",
      },
      {
        q: "Why is RTX A6000 popular for budget AI workloads?",
        a: "RTX A6000 delivers 48 GB of ECC VRAM at under $0.50–$0.80/hr, making it one of the lowest-cost ways to fit large models or high-resolution diffusion pipelines in memory without stepping up to HBM datacenter GPUs.",
      },
      {
        q: "Do AWS or GCP offer RTX A6000 instances?",
        a: "Major hyperscalers generally do not offer RTX A6000 on-demand instances; instead they offer L4, L40S (g6e), or A100/H100 tiers, making specialist clouds the primary source for RTX A6000 rentals.",
      },
    ],
  },
  {
    slug: "rtx-4090",
    name: "NVIDIA RTX 4090",
    shortName: "RTX 4090",
    architecture: "Ada Lovelace (GDDR6X)",
    vram: "24 GB GDDR6X",
    memoryBandwidth: "1.01 TB/s",
    interconnect: "PCIe Gen4",
    summary:
      "High-clock consumer Ada Lovelace GPU offering unmatched single-card FP16/FP8 compute per dollar for workloads that fit within 24 GB VRAM.",
    typicalWorkloads: [
      "Fast interactive inference for 7B–14B LLMs and 4-bit quantized 32B models",
      "High-speed Flux / SDXL image generation and ComfyUI workflows",
      "Rapid prototyping, LoRA training, and speech-to-text batch jobs",
    ],
    seoTitle: "NVIDIA RTX 4090 Cloud Pricing (2026): 24GB $/hr Comparison | ComputeHub",
    seoDescription:
      "Compare 2026 NVIDIA RTX 4090 24GB cloud GPU hourly pricing on specialist clouds and estimate monthly server costs with ComputeHub's free calculator.",
    faqs: [
      {
        q: "How much does an NVIDIA RTX 4090 cost per hour in the cloud?",
        a: "Published on-demand RTX 4090 rates start at $0.59/hr on RunPod Community Cloud and $0.69/hr on RunPod Secure Cloud, with dynamic peer-to-peer marketplaces like Vast.ai often fluctuating even lower.",
      },
      {
        q: "Why aren't AWS or GCP listed for RTX 4090 pricing?",
        a: "Hyperscalers like AWS and GCP do not deploy consumer GeForce RTX 4090 cards in their datacenters due to NVIDIA's datacenter licensing terms. RTX 4090 cloud capacity is exclusively served by specialist and marketplace clouds.",
      },
      {
        q: "When should I pick RTX 4090 over L40S or RTX A6000?",
        a: "Pick RTX 4090 whenever your workload fits inside 24 GB VRAM — its 1.01 TB/s memory bandwidth and high boost clocks often outperform older 48 GB cards at a lower hourly price.",
      },
    ],
  },
];

export function getGpuProfile(slug: string): GpuProfile | undefined {
  return GPU_PROFILES.find((profile) => profile.slug === slug);
}

export function getEntriesByGpuSlug(slug: string): PricingIndexEntry[] {
  return GPU_PRICING_INDEX.filter((entry) => entry.gpuSlug === slug).sort(
    (a, b) => a.priceUsdPerGpuHour - b.priceUsdPerGpuHour
  );
}

export function getCheapestByGpuSlug(slug: string): PricingIndexEntry | undefined {
  const entries = getEntriesByGpuSlug(slug);
  return entries[0];
}

export const PRICING_PROVIDERS: PricingProvider[] = Array.from(
  new Set(GPU_PRICING_INDEX.map((entry) => entry.provider))
);

export const SPECIALIST_PROVIDER_COUNT = new Set(
  GPU_PRICING_INDEX.filter((e) => e.category === "specialist").map((e) => e.provider)
).size;

export const HYPERSCALER_PROVIDER_COUNT = new Set(
  GPU_PRICING_INDEX.filter((e) => e.category === "hyperscaler").map((e) => e.provider)
).size;

export const cheapestEntry = GPU_PRICING_INDEX.reduce((best, entry) =>
  entry.priceUsdPerGpuHour < best.priceUsdPerGpuHour ? entry : best
);
