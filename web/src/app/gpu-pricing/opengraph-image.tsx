import { ImageResponse } from "next/og";

export const alt = "2026 GPU Cloud Pricing Index — H200, H100, A100, L40S, RTX 4090 | ComputeHub";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

const gpus = [
    { name: "NVIDIA H200", vram: "141 GB HBM3e" },
    { name: "NVIDIA H100", vram: "80 GB HBM3" },
    { name: "NVIDIA A100", vram: "80 GB / 40 GB" },
    { name: "NVIDIA L40S", vram: "48 GB GDDR6" },
    { name: "RTX 4090", vram: "24 GB GDDR6X" },
];

export default function GpuPricingOpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#f5f2e9",
                    color: "#202522",
                    padding: "56px 68px",
                    fontFamily: "Georgia, 'Times New Roman', serif",
                }}
            >
                {/* Top publication header */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderBottom: "2px solid #202522",
                        paddingBottom: "20px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            fontFamily: "system-ui, sans-serif",
                            fontSize: "20px",
                            fontWeight: 700,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "#5b2a68",
                        }}
                    >
                        <span>COMPUTEHUB RESEARCH</span>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            fontFamily: "system-ui, sans-serif",
                            fontSize: "18px",
                            fontWeight: 600,
                            color: "#4d524e",
                            padding: "6px 14px",
                            border: "1px solid #cfc8b8",
                            borderRadius: "6px",
                            backgroundColor: "#ede8db",
                        }}
                    >
                        Open Benchmark · CSV &amp; JSON
                    </div>
                </div>

                {/* Main Title */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "18px",
                        marginTop: "12px",
                    }}
                >
                    <div
                        style={{
                            fontSize: "66px",
                            fontWeight: 700,
                            lineHeight: 1.06,
                            letterSpacing: "-0.025em",
                            color: "#202522",
                        }}
                    >
                        2026 GPU Cloud Pricing Index
                    </div>
                    <div
                        style={{
                            fontFamily: "system-ui, sans-serif",
                            fontSize: "26px",
                            fontWeight: 500,
                            color: "#5b2a68",
                            letterSpacing: "0.01em",
                        }}
                    >
                        H200 · H100 · A100 · L40S · RTX 4090
                    </div>
                </div>

                {/* GPU Strip */}
                <div
                    style={{
                        display: "flex",
                        gap: "14px",
                        width: "100%",
                    }}
                >
                    {gpus.map((gpu) => (
                        <div
                            key={gpu.name}
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                flex: 1,
                                padding: "16px 18px",
                                backgroundColor: "#ece7da",
                                borderTop: "3px solid #5b2a68",
                                borderRight: "1px solid #d7d0c0",
                                borderBottom: "1px solid #d7d0c0",
                                borderLeft: "1px solid #d7d0c0",
                                fontFamily: "system-ui, sans-serif",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "19px",
                                    fontWeight: 700,
                                    color: "#202522",
                                    marginBottom: "4px",
                                }}
                            >
                                {gpu.name}
                            </div>
                            <div
                                style={{
                                    fontSize: "14px",
                                    color: "#5a5f5b",
                                }}
                            >
                                {gpu.vram}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Footer */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid #cfc8b8",
                        paddingTop: "18px",
                        fontFamily: "system-ui, sans-serif",
                        fontSize: "18px",
                        color: "#4d524e",
                    }}
                >
                    <span>Specialist Clouds vs. Hyperscalers · RunPod, Vast.ai, Lambda, CoreWeave, AWS, GCP</span>
                    <span style={{ fontWeight: 600, color: "#202522" }}>
                        computehub.pardpro.ca/gpu-pricing
                    </span>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
