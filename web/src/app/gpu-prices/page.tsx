import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: "Live GPU Cloud Price Tracker — Real-Time A100, H100 & RTX 4090 Availability | ComputeHub",
    },
    description: "Track live cloud GPU availability and real-time hourly prices across RunPod, Vast.ai, and TensorDock. Filter NVIDIA H100, A100, and RTX 4090 instances updated every 60 seconds.",
    keywords: "live GPU availability, real-time GPU cloud prices, A100 availability, H100 live pricing, RTX 4090 cloud, RunPod pricing, Vast.ai comparison",
    alternates: {
        canonical: "https://computehub.pardpro.ca/gpu-prices",
    },
    openGraph: {
        title: "Live GPU Cloud Price Tracker — Real-Time Availability | ComputeHub",
        description: "Track live cloud GPU availability and real-time hourly rates across providers.",
        type: "website",
        url: "https://computehub.pardpro.ca/gpu-prices",
    },
};

export { default } from "./gpu-prices-content";
