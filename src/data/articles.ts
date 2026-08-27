import type { Article } from "@/types";

export const articles: Article[] = [
  {
    id: "1",
    slug: "why-rust-is-eating-systems-programming",
    title: "Why Rust Is Eating Systems Programming",
    subtitle:
      "Memory safety without garbage collection is no longer a trade-off — it's a competitive advantage.",
    excerpt:
      "Rust's ownership model has moved from niche curiosity to default choice for infrastructure teams. Here's what changed and why C++ teams are migrating.",
    content: `
<p>Five years ago, suggesting Rust for production infrastructure would get you laughed out of the room. Today, companies like AWS, Microsoft, and Cloudflare ship critical path services in Rust. The shift isn't hype — it's a response to real costs.</p>

<p>Every memory safety bug in C or C++ is a potential security incident. The CVE database tells a sobering story: buffer overflows, use-after-free, and null pointer dereferences account for a disproportionate share of critical vulnerabilities. Rust eliminates these at compile time through its ownership and borrowing system.</p>

<h2>The Ownership Model in Practice</h2>

<p>Rust's core insight is that most memory bugs come from unclear ownership. When you know exactly who owns a piece of memory and when it gets freed, you can verify safety statically. The borrow checker enforces these rules without runtime overhead.</p>

<p>Consider a typical network service handling thousands of concurrent connections. In C, you'd manage connection state with careful malloc/free discipline or a custom arena allocator. In Rust, the type system tracks lifetimes automatically. A connection that closes can't accidentally be accessed again — the compiler rejects it.</p>

<h2>Performance Without Sacrifice</h2>

<p>The common misconception is that safety requires garbage collection and GC pauses. Rust proves otherwise. Zero-cost abstractions mean that safe Rust compiles to code as fast as hand-written C. Benchmarks from the Tokio async runtime show Rust services matching or beating equivalent Go implementations on throughput while using less memory.</p>

<p>Teams migrating from Go often cite predictable latency as the primary win. No GC spikes means your p99 stays tight under load. For payment processors and real-time systems, that matters more than raw throughput.</p>

<h2>The Ecosystem Maturity Curve</h2>

<p>Early Rust adopters struggled with immature libraries and fighting the borrow checker. The 2021 edition and subsequent tooling improvements changed the experience dramatically. Cargo remains the best package manager in any language. Crates.io has production-ready libraries for virtually every domain.</p>

<p>wasm-bindgen, tokio, serde, and axum form a stack that lets you build web services, CLI tools, and embedded firmware with the same language. Cross-compilation works reliably. Documentation quality on docs.rs sets an industry standard.</p>

<h2>What This Means for Your Team</h2>

<p>If you're maintaining C++ infrastructure, start with bounded experiments. Rewrite a single service with clear boundaries. Use Rust for new projects where you'd previously reach for Go or C++. The learning curve is real — budget 2-3 months for experienced engineers to become productive — but the long-term maintenance savings compound.</p>

<p>The systems programming landscape has permanently shifted. Rust isn't replacing everything overnight, but for teams that care about reliability and performance, it's becoming the rational default.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=600&fit=crop",
    category: "backend",
    tags: ["Rust", "Systems", "Performance"],
    authorId: "sarah-chen",
    publishedAt: "2026-08-20",
    readingTime: 8,
    featured: true,
  },
  {
    id: "2",
    slug: "building-production-llm-pipelines",
    title: "Building Production LLM Pipelines That Don't Break at 3 AM",
    subtitle:
      "Lessons from shipping LLM features to millions of users without burning through your API budget.",
    excerpt:
      "Prompt engineering is the tip of the iceberg. Real production LLM systems need caching, fallbacks, evaluation harnesses, and cost controls.",
    content: `
<p>Every startup wants an AI feature. Most ship a chatbot wrapper around GPT-4 and discover three problems within weeks: costs spiral, latency kills UX, and quality degrades unpredictably. Production LLM engineering is a distinct discipline from model research.</p>

<h2>Start With Evaluation, Not Prompts</h2>

<p>Before writing production prompts, build an evaluation dataset. Collect 200-500 real user queries from your domain. Define success criteria that humans can score consistently. Run every prompt change against this benchmark before deploying.</p>

<p>Tools like LangSmith, Braintrust, and open-source alternatives let you track prompt versions, compare outputs, and catch regressions. Treat prompts like code: version them, review them, and test them.</p>

<h2>Caching Is Your First Optimization</h2>

<p>Semantic caching can cut API costs by 40-60% for many applications. When a new query is semantically similar to a cached response, return the cached result. Embedding-based similarity with a threshold tuned to your use case works surprisingly well.</p>

<p>Exact-match caching on normalized queries handles another chunk. Combine both layers. Cache at multiple levels: identical prompts, similar prompts, and partial completions for streaming responses.</p>

<h2>Design for Failure</h2>

<p>LLM APIs fail. Rate limits hit. Models get deprecated. Your pipeline needs graceful degradation. Define fallback chains: primary model → cheaper model → cached response → templated fallback → honest error message.</p>

<p>Circuit breakers prevent cascade failures when an API is down. Queue overflow requests rather than failing immediately. Users prefer a delayed response over an error.</p>

<h2>Cost Controls That Actually Work</h2>

<p>Set per-user and per-request token limits. Use smaller models for classification and routing before calling expensive models for generation. Batch requests where latency allows. Monitor cost per feature, not just total spend.</p>

<p>The teams that succeed treat LLM infrastructure as platform engineering. They build reusable components — retrievers, rerankers, guardrails, evaluators — rather than one-off prompt chains per feature.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop",
    category: "ai",
    tags: ["LLM", "MLOps", "Production"],
    authorId: "marcus-rivera",
    publishedAt: "2026-08-18",
    readingTime: 7,
    featured: true,
  },
  {
    id: "3",
    slug: "zero-trust-architecture-practical-guide",
    title: "Zero Trust Architecture: A Practical Guide for Real Companies",
    subtitle:
      "Skip the vendor pitch. Here's how to implement zero trust incrementally without rebuilding everything.",
    excerpt:
      "Zero trust isn't a product you buy — it's an architecture principle. This guide covers identity, network segmentation, and monitoring in phases.",
    content: `
<p>Zero trust has become vendor marketing shorthand for selling more security tools. The actual NIST definition is simpler: never trust, always verify, assume breach. Implementing it doesn't require ripping out your VPN tomorrow.</p>

<h2>Phase 1: Identity as the Perimeter</h2>

<p>Start where every zero trust journey should: identity. Implement single sign-on across all applications. Enforce MFA on every account, especially admin and developer access. Use conditional access policies — block logins from unexpected geographies, require MFA for sensitive apps.</p>

<p>Service accounts need the same rigor. Rotate credentials automatically. Use workload identity where possible instead of long-lived API keys. Audit who has access to what, quarterly at minimum.</p>

<h2>Phase 2: Network Segmentation</h2>

<p>Flat networks are a liability. Segment by sensitivity: public-facing services, internal applications, data stores, and admin tools should live in separate network zones. Micro-segmentation in cloud environments uses security groups and network policies rather than physical VLANs.</p>

<p>Default deny between segments. Explicitly allow only required traffic. Log everything that crosses boundaries. When an attacker compromises a web server, they shouldn't reach your database directly.</p>

<h2>Phase 3: Continuous Verification</h2>

<p>Authentication at login isn't enough. Session tokens should be short-lived. Re-verify for sensitive operations. Device posture checks — is the endpoint patched, encrypted, managed — add another verification layer.</p>

<p>Behavioral analytics catch anomalies: unusual data access patterns, login times, or geographic jumps. These signals feed automated response: step-up authentication, session termination, or alert to security team.</p>

<h2>Measuring Progress</h2>

<p>Track metrics that matter: percentage of apps behind SSO, MFA adoption rate, mean time to revoke compromised credentials, and network segmentation coverage. Zero trust is a maturity model, not a checkbox. Progress over perfection.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&h=600&fit=crop",
    category: "security",
    tags: ["Zero Trust", "Security", "Architecture"],
    authorId: "elena-volkov",
    publishedAt: "2026-08-15",
    readingTime: 6,
  },
  {
    id: "4",
    slug: "react-server-components-deep-dive",
    title: "React Server Components: What They Actually Solve",
    subtitle:
      "RSC isn't just about performance — it's a new composition model for the full stack.",
    excerpt:
      "Server Components change how we think about data fetching, bundle size, and component boundaries. A clear breakdown without the framework wars.",
    content: `
<p>React Server Components sparked heated debate when they landed in Next.js. Some called them revolutionary. Others saw unnecessary complexity. The truth is more nuanced: RSC solves specific problems exceptionally well and introduces new trade-offs.</p>

<h2>The Bundle Size Problem</h2>

<p>Traditional React ships component logic to the client. Heavy dependencies — markdown parsers, date libraries, charting tools — inflate your JavaScript bundle even when they're only used for static content. Server Components run on the server. Their code never reaches the browser.</p>

<p>A blog post renderer using a markdown library as a Server Component adds zero bytes to the client bundle. The HTML streams to the client. Interactive parts — comments, likes, search — remain Client Components with minimal JavaScript.</p>

<h2>Data Fetching Without Waterfalls</h2>

<p>Server Components fetch data during render on the server. No useEffect waterfalls. No loading state management for initial data. The component tree resolves data in parallel naturally because the server awaits all fetches before streaming the response.</p>

<p>This eliminates an entire class of bugs: stale closures in effects, race conditions in concurrent fetches, and hydration mismatches from client-side data loading.</p>

<h2>Composition Patterns</h2>

<p>The powerful pattern is Server Component parents wrapping Client Component children. Pass Server Component output as children to Client Components. The server renders static shells; client components hydrate only interactive islands.</p>

<p>Think of your page as layers: server-rendered layout and content, client-interactive widgets embedded where needed. This "islands architecture" existed before RSC, but RSC makes it the default React pattern.</p>

<h2>When Not to Use RSC</h2>

<p>Highly interactive UIs with frequent client-side state updates don't benefit much. Real-time dashboards, drawing tools, and games should stay client-heavy. RSC shines for content sites, dashboards with server data, and apps where most UI is read-heavy.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop",
    category: "frontend",
    tags: ["React", "RSC", "Next.js"],
    authorId: "james-okonkwo",
    publishedAt: "2026-08-12",
    readingTime: 6,
  },
  {
    id: "5",
    slug: "kubernetes-cost-optimization",
    title: "Kubernetes Cost Optimization: 12 Tactics That Actually Work",
    subtitle:
      "Your cluster is probably wasting 30-50% of its spend. Here's how to find and fix it.",
    excerpt:
      "Rightsizing, autoscaling, spot instances, and namespace quotas — practical tactics from teams running clusters at scale.",
    content: `
<p>Kubernetes makes scaling easy. It also makes overspending easy. Default resource requests, idle nodes, and forgotten staging environments silently drain budgets. Most teams can cut cluster costs 30-50% without sacrificing reliability.</p>

<h2>Rightsize Your Workloads</h2>

<p>Check actual CPU and memory usage against requests and limits. Tools like Kubecost, Goldilocks, and Vertical Pod Autoscaler recommendations reveal over-provisioned pods. A pod requesting 2GB memory but using 200MB is wasting money on every node it schedules.</p>

<p>Start with the biggest offenders. Batch jobs and cron workloads often have generous defaults from copy-paste Helm values. Tune them based on observed metrics.</p>

<h2>Autoscaling Everything</h2>

<p>Cluster autoscaler removes idle nodes. HPA scales pods based on metrics. VPA adjusts resource requests over time. Together they match capacity to demand automatically. Set minimum replicas to zero for non-critical dev environments using KEDA or custom controllers.</p>

<h2>Spot and Reserved Instances</h2>

<p>Fault-tolerant workloads — batch processing, CI runners, dev environments — run well on spot instances with 60-90% discounts. Mix spot and on-demand nodes. Use node affinity to keep critical services on stable nodes while batch work uses spot.</p>

<h2>Namespace Governance</h2>

<p>Implement ResourceQuotas per namespace. Chargeback or showback reports create accountability. Teams that see their cluster costs take action. Automated cleanup of namespaces older than 30 days in non-production clusters prevents zombie environments.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1667372393119-3d4c48fab07c?w=1200&h=600&fit=crop",
    category: "devops",
    tags: ["Kubernetes", "Cost", "Cloud"],
    authorId: "priya-nair",
    publishedAt: "2026-08-10",
    readingTime: 5,
  },
  {
    id: "6",
    slug: "typescript-5-5-type-system-wins",
    title: "TypeScript 5.5: Type System Wins You Should Be Using",
    subtitle:
      "Inferred type predicates, import attributes, and better control flow analysis change daily workflows.",
    excerpt:
      "The latest TypeScript release packs practical improvements that reduce type gymnastics and catch more bugs at compile time.",
    content: `
<p>TypeScript releases used to mean incremental improvements. Recent versions deliver features that change how you write everyday code. TypeScript 5.5 continues this trend with inferred type predicates and refined control flow analysis.</p>

<h2>Inferred Type Predicates</h2>

<p>Before 5.5, narrowing arrays required explicit type predicate functions. Now TypeScript infers predicates from filter callbacks when the return type is a type guard. Filtering undefined from an array automatically narrows the type without annotation.</p>

<p>This removes dozens of verbose filter-as-type-guard patterns across typical codebases. Less ceremony, same safety.</p>

<h2>Import Attributes</h2>

<p>Import attributes stabilize the syntax for importing JSON and other non-JS modules. Consistent with ECMAScript standards. Better tree-shaking for configuration files loaded at build time.</p>

<h2>Control Flow Analysis Improvements</h2>

<p>TypeScript now tracks variable assignments more precisely through branches. Fewer false positives on unreachable code checks. Better narrowing after compound assignments. The compiler understands your intent more often without explicit annotations.</p>

<p>Upgrade paths are smooth. Run the migration tool, fix any new errors — they're usually legitimate bugs the stricter analysis caught — and enjoy cleaner code.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1200&h=600&fit=crop",
    category: "frontend",
    tags: ["TypeScript", "JavaScript", "Types"],
    authorId: "james-okonkwo",
    publishedAt: "2026-08-08",
    readingTime: 4,
  },
  {
    id: "7",
    slug: "vector-databases-comparison-2026",
    title: "Vector Databases in 2026: A Honest Comparison",
    subtitle:
      "Pinecone, Weaviate, pgvector, and Qdrant — tested on the same RAG workload.",
    excerpt:
      "We benchmarked four vector databases on retrieval accuracy, latency, and ops complexity. The winner depends on your scale and team.",
    content: `
<p>Vector databases exploded with the RAG boom. Marketing claims are impossible to compare. We ran the same embedding pipeline, same queries, and same hardware across Pinecone, Weaviate, pgvector, and Qdrant.</p>

<h2>Test Setup</h2>

<p>One million document chunks from technical documentation. 1536-dimension embeddings from text-embedding-3-small. Query set of 500 questions with human-rated ground truth relevance scores. Measured p50/p95 latency, recall@10, and monthly cost at our scale.</p>

<h2>Results Summary</h2>

<p>pgvector won on simplicity for teams already on PostgreSQL. Add the extension, create an index, query with SQL. Performance was competitive up to about 5M vectors on a well-tuned instance. Ops complexity was lowest — no new system to manage.</p>

<p>Pinecone delivered the best managed experience. Lowest ops overhead, consistent latency, but highest cost at scale. Best for teams that want to ship fast and optimize cost later.</p>

<p>Qdrant offered the best raw performance in our benchmarks. Rust-based, efficient memory usage, excellent filtering capabilities. Self-hosted ops require expertise but the open-source path is compelling.</p>

<p>Weaviate balanced features and performance. Built-in hybrid search, GraphQL API, and modular architecture. Good middle ground for teams wanting more than pgvector without full managed cost.</p>

<h2>Recommendation</h2>

<p>Start with pgvector if you're on Postgres. Move to a dedicated vector DB when you hit scale limits or need features like hybrid search at volume. Don't over-engineer early — most RAG apps don't need millions of vectors on day one.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
    category: "data",
    tags: ["Vector DB", "RAG", "AI"],
    authorId: "marcus-rivera",
    publishedAt: "2026-08-05",
    readingTime: 7,
  },
  {
    id: "8",
    slug: "swiftui-vs-react-native-2026",
    title: "SwiftUI vs React Native in 2026: Choose Based on Team, Not Hype",
    subtitle:
      "Cross-platform dreams meet platform-specific reality. A decision framework for mobile tech leads.",
    excerpt:
      "Both ecosystems matured significantly. Here's how to pick the right stack for your product and team constraints.",
    content: `
<p>The mobile development landscape in 2026 looks nothing like 2020. SwiftUI is production-ready. React Native's new architecture shipped. Flutter holds enterprise share. The "one codebase everywhere" promise still seduces, but trade-offs remain real.</p>

<h2>When SwiftUI Wins</h2>

<p>iOS-first products with premium UX requirements should use SwiftUI. Native performance, first-class platform APIs, and Apple's design language integration are unmatched. SwiftUI's declarative model matured — complex animations and state management work reliably now.</p>

<p>Teams with iOS expertise ship faster in SwiftUI than fighting React Native's bridge for platform-specific features. App Store optimization, widgets, and Apple ecosystem integration favor native.</p>

<h2>When React Native Wins</h2>

<p>Teams with strong React web developers and genuine need for both iOS and Android benefit from React Native. Code sharing across web and mobile via React is real when you architect for it. The new architecture (Fabric, TurboModules) fixed most performance complaints.</p>

<p>Startup MVPs validating on both platforms in weeks, not months, still favor React Native. OTA updates via Expo accelerate iteration.</p>

<h2>The Hybrid Path</h2>

<p>Many successful apps use React Native for most screens and native modules for performance-critical paths — camera, maps, animations. Don't force one approach everywhere. Platform modules let you drop to native when needed.</p>

<p>Evaluate team skills, platform priorities, and timeline. The technically "best" framework matters less than the one your team can ship and maintain.</p>
`,
    coverImage:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=600&fit=crop",
    category: "mobile",
    tags: ["SwiftUI", "React Native", "Mobile"],
    authorId: "james-okonkwo",
    publishedAt: "2026-08-02",
    readingTime: 5,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getArticlesByAuthor(authorId: string): Article[] {
  return articles.filter((a) => a.authorId === authorId);
}

export function getFeaturedArticles(): Article[] {
  return articles.filter((a) => a.featured);
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase().trim();
  if (!q) return articles;
  return articles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q)) ||
      a.category.toLowerCase().includes(q)
  );
}
