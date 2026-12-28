const specifications = [
    {
        index: "01",
        title: "Multi-Cloud Lifecycle",
        spec: "RUNPOD · VAST.AI · UNIFIED DEPLOYMENTS",
        description:
            "Provision, stop, restart, and terminate GPU instances across RunPod and Vast.ai from one consistent control plane. Bring your own Docker images and SSH keys without rewriting scripts per vendor.",
    },
    {
        index: "02",
        title: "Automated Cost Guardrails",
        spec: "BUDGET CAPS · IDLE DETECTION · AUTO-STOP",
        description:
            "Define deterministic IF-THEN policies that halt runaway spending before the invoice arrives. Automatically stop idle nodes, restart crashed containers, and route alerts to Telegram, Email, or Webhooks.",
    },
    {
        index: "03",
        title: "Built-in WebSSH & Live Telemetry",
        spec: "XTERM.JS · GPU UTILIZATION · REAL-TIME COST",
        description:
            "Attach directly to running pods from your browser with WebSSH while tracking live hourly burn, VRAM pressure, and container health across organizations and projects.",
    },
    {
        index: "04",
        title: "Zero-Friction Self-Hosting",
        spec: "DOCKER COMPOSE · LOCAL AUTH · MIT CORE",
        description:
            "Deploy the entire stack on your own laptop or private VPS with a single Docker Compose command. Credentials stay encrypted in your database — never routed through a third-party SaaS broker.",
    },
];

export function Features() {
    return (
        <section id="features" className="border-t border-[#1A1F1C] bg-[#F4F1E8] py-20 md:py-28">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                    {/* Left Column: Editorial Lead + Guardrail Spec */}
                    <div className="space-y-6">
                        <div className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#B5381A]">
                            01 / ARCHITECTURE
                        </div>

                        <h2 className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-[#1A1F1C] not-italic sm:text-4xl lg:text-[42px]">
                            Built for engineers who actually pay the GPU bill.
                        </h2>

                        <p className="text-[15px] leading-[1.7] text-[#545B56]">
                            ComputeHub sits above cloud providers rather than reselling compute.
                            You connect your own provider API keys, pay wholesale provider rates
                            with zero markup, and gain a single operational ledger over every
                            active instance.
                        </p>

                        {/* Automation Guardrail Spec Block */}
                        <div className="border border-[#1A1F1C] bg-[#1A1F1C] text-[#F4F1E8]">
                            <div className="flex items-center justify-between border-b border-[#343B37] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#CFC8B8]">
                                <span>AUTOMATION GUARDRAIL SPEC</span>
                                <span className="text-[#E06C4F]">IF-THEN ENGINE</span>
                            </div>
                            <pre className="overflow-x-auto px-4 py-4 font-mono text-xs leading-[1.75] text-[#F4F1E8]">
                                <code>
                                    <span className="text-[#E06C4F]">IF</span>{"   "}monthly_spend &gt; $250
                                    {"\n"}
                                    <span className="text-[#E06C4F]">OR</span>{"   "}idle_gpu_util &lt; 5% for 30m
                                    {"\n"}
                                    <span className="text-[#CFC8B8]">-&gt;</span>{"   "}STOP instance
                                    {"\n"}
                                    <span className="text-[#CFC8B8]">+</span>{"    "}NOTIFY telegram
                                </code>
                            </pre>
                        </div>
                    </div>

                    {/* Right Column: 4 Numbered Horizontal Specification Rows */}
                    <div className="border-b border-[#CFC8B8]">
                        {specifications.map((item) => (
                            <div
                                key={item.index}
                                className="grid grid-cols-1 gap-3 border-t border-[#CFC8B8] py-7 sm:grid-cols-[56px_minmax(0,1fr)] sm:gap-6"
                            >
                                <div className="font-mono text-xs font-semibold tracking-[0.12em] text-[#B5381A] sm:pt-1">
                                    {item.index}
                                </div>
                                <div className="space-y-2.5">
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <h3 className="font-serif text-2xl font-normal leading-tight text-[#1A1F1C] not-italic">
                                            {item.title}
                                        </h3>
                                    </div>
                                    <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#545B56]">
                                        {item.spec}
                                    </div>
                                    <p className="text-[15px] leading-[1.65] text-[#545B56]">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
