import { ImageResponse } from "next/og";

export const alt = "ComputeHub — Open-Source Multi-Cloud GPU Management & Pricing Index";
export const size = {
    width: 1200,
    height: 630,
};
export const contentType = "image/png";

const providers = ["RunPod", "Vast.ai", "Lambda", "CoreWeave"];

export default function OpenGraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    backgroundColor: "#141817",
                    color: "#f5f2e9",
                    padding: "64px 72px",
                    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
                    position: "relative",
                }}
            >
                {/* Top accent bar */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "14px",
                        }}
                    >
                        <div
                            style={{
                                width: "44px",
                                height: "44px",
                                borderRadius: "6px",
                                backgroundColor: "#f5f2e9",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                                fontSize: "24px",
                                fontWeight: 700,
                                color: "#141817",
                            }}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    top: "6px",
                                    left: "6px",
                                    width: "6px",
                                    height: "6px",
                                    borderRadius: "999px",
                                    backgroundColor: "#B5381A",
                                }}
                            />
                            C
                        </div>
                        <span
                            style={{
                                fontSize: "28px",
                                fontWeight: 700,
                                letterSpacing: "-0.02em",
                                color: "#f5f2e9",
                            }}
                        >
                            ComputeHub
                        </span>
                    </div>

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            padding: "8px 18px",
                            borderRadius: "999px",
                            border: "1px solid #303835",
                            backgroundColor: "#1d2321",
                            fontSize: "18px",
                            color: "#c8c2b4",
                            letterSpacing: "0.02em",
                        }}
                    >
                        Self-Hosted · MIT License
                    </div>
                </div>

                {/* Center headline */}
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "24px",
                        maxWidth: "980px",
                    }}
                >
                    <div
                        style={{
                            fontSize: "62px",
                            fontWeight: 700,
                            lineHeight: 1.08,
                            letterSpacing: "-0.03em",
                            color: "#f5f2e9",
                        }}
                    >
                        Open-Source Multi-Cloud GPU Management &amp; Pricing Index
                    </div>

                    <div
                        style={{
                            fontSize: "24px",
                            lineHeight: 1.45,
                            color: "#b7b2a5",
                        }}
                    >
                        Compare live hourly GPU rates, automate deployments, and enforce cost-limit shutdowns from one self-hosted control plane.
                    </div>
                </div>

                {/* Bottom providers & domain */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderTop: "1px solid #2a312e",
                        paddingTop: "28px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        {providers.map((provider) => (
                            <div
                                key={provider}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "8px 16px",
                                    borderRadius: "8px",
                                    backgroundColor: "#1f2624",
                                    border: "1px solid #323b38",
                                    fontSize: "18px",
                                    fontWeight: 500,
                                    color: "#e6e1d5",
                                }}
                            >
                                {provider}
                            </div>
                        ))}
                    </div>

                    <div
                        style={{
                            fontSize: "20px",
                            color: "#9f9a8d",
                            fontWeight: 500,
                        }}
                    >
                        computehub.pardpro.ca
                    </div>
                </div>
            </div>
        ),
        {
            ...size,
        }
    );
}
