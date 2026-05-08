export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      <div className="max-w-3xl mx-auto px-6 py-20">

        {/* Hero */}
        <div className="text-center mb-20">
          <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
            For dev teams &amp; security engineers
          </div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Prioritize GitHub Security Alerts<br />
            <span className="text-[#58a6ff]">by Business Impact</span>
          </h1>
          <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
            Stop drowning in noise. Our scoring engine analyzes code exposure, dependency criticality, and exploit likelihood so your team fixes what actually matters.
          </p>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block bg-[#238636] hover:bg-[#2ea043] text-white font-semibold px-8 py-3 rounded-md transition-colors"
          >
            Get Started — $14/mo
          </a>
        </div>

        {/* Feature highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
          {[
            { title: "Risk Scoring", desc: "Composite score from CVSS, code reachability, and business context." },
            { title: "Usage Analysis", desc: "Detects whether vulnerable code paths are actually called in production." },
            { title: "GitHub Native", desc: "Connects directly to GitHub API — no extra tooling or agents needed." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="text-white font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
          <div className="max-w-sm mx-auto bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center">
            <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
            <div className="text-5xl font-bold text-white mb-1">$14</div>
            <div className="text-[#8b949e] mb-6">/month</div>
            <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
              {[
                "Unlimited repositories",
                "Real-time alert prioritization",
                "Business context scoring",
                "Dependency criticality analysis",
                "Slack &amp; email digest"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-[#3fb950]">&#10003;</span>
                  <span dangerouslySetInnerHTML={{ __html: item }} />
                </li>
              ))}
            </ul>
            <a
              href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
              className="block bg-[#238636] hover:bg-[#2ea043] text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Start Now
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: "How does the risk scoring work?",
                a: "We combine CVSS severity, whether the vulnerable code is reachable from your entry points, how widely the dependency is used, and any business context you provide to produce a single prioritized score."
              },
              {
                q: "What GitHub permissions are required?",
                a: "Read access to your repositories and security alerts is all we need. We never write to your repos or store your source code."
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes. Cancel from your billing dashboard at any time and you won't be charged again. Your access continues until the end of the billing period."
              }
            ].map((item) => (
              <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
                <h3 className="text-white font-semibold mb-2">{item.q}</h3>
                <p className="text-sm text-[#8b949e]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <footer className="text-center text-xs text-[#484f58]">
          &copy; {new Date().getFullYear()} GitHub Security Alert Prioritizer. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
