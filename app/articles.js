// The editorial catalogue is kept separate from the page components.
// Add or update articles here; slugs are stable URLs and bookmark identifiers.
export const articles = [
  {
    slug: "reliable-llm-applications", category: "AI Engineering",
    title: "Engineering reliable LLM applications for production",
    description: "A practical approach to grounding, evaluating and monitoring language-model applications before they reach real users.",
    image: "/images/editorial/llm-production.webp", alt: "Software workstation in a production data center",
    sections: [
      { heading: "Start with an evaluation set, not a prompt", text: "Define the jobs the application must do and the errors it cannot afford. Build a small versioned set of representative requests, including ambiguous wording, outdated information and cases where the correct response is to decline. Compare candidate prompts and models against the same set. Task completion, factual grounding and latency are often more informative than a general preference score." },
      { heading: "Make retrieval observable", text: "For applications that use retrieval-augmented generation, capture the query, document identifiers, retrieval scores and context budget in an appropriately redacted trace. Test whether the correct document is retrieved independently of whether the model uses it well. This separates search quality from generation quality and makes regressions easier to diagnose." },
      { heading: "Treat tool calls as controlled operations", text: "Validate tool arguments against a schema, check permissions outside the model, and require confirmation for consequential actions. Apply timeouts and sensible limits on repeated calls. A model-generated request is an input to an application, not a substitute for authorization." },
      { heading: "Ship changes with a regression gate", text: "Measure quality, request latency, failure rates and per-request resource consumption before and after a change. Release gradually, keep the previous configuration available, and use incident samples to improve the evaluation set. A dependable system combines model capabilities with conventional software-engineering controls." },
    ],
  },
  {
    slug: "event-driven-idempotency", category: "Software Architecture",
    title: "Designing event-driven services without duplicate side effects",
    description: "How idempotency, transactional outboxes and consumer-side deduplication make distributed workflows easier to reason about.",
    image: "/images/editorial/02.webp", alt: "Developer reviewing software on multiple monitors",
    sections: [
      { heading: "Assume an event may arrive more than once", text: "A message can be delivered again when a consumer crashes before acknowledging it, a network response is lost, or a producer retries. Decide which business effects must happen once, then design the consumer around a stable event or operation identifier. Do not rely on a single process remembering which messages it has seen." },
      { heading: "Keep state changes and publication coordinated", text: "An outbox table lets an application record an event in the same database transaction as a business change. A separate relay publishes outstanding events and retries failures. The relay itself can publish duplicates, so consumers still need idempotent handling." },
      { heading: "Make the deduplication boundary explicit", text: "A unique constraint on a processed-event key, checked in the same transaction as the database side effect, can prevent repeat writes. External operations require their own idempotency strategy; a local database transaction cannot automatically roll back a third-party API request." },
      { heading: "Monitor the failure path", text: "Track consumer lag, retry rates, dead-letter queues and the age of unpublished outbox entries. Test crashes between a state change and acknowledgement. Document how operators replay events safely and what ordering constraints each workflow requires." },
    ],
  },
  {
    slug: "postgresql-query-performance", category: "Data Engineering",
    title: "Diagnosing slow PostgreSQL queries as data grows",
    description: "Move beyond adding indexes blindly: read query plans, identify cardinality errors and improve access patterns using production-like workloads.",
    image: "/images/editorial/03.webp", alt: "Enterprise data infrastructure in a server aisle",
    sections: [
      { heading: "Find the expensive query first", text: "Rank query patterns by total time, frequency and worst-case latency instead of optimizing only a convenient example. Reproduce the relevant data distribution and parameters in a safe environment. An operation that is inexpensive with a thousand records may behave differently with a million records and skewed values." },
      { heading: "Read the plan in context", text: "Use EXPLAIN to inspect the planner's estimates; EXPLAIN ANALYZE executes the statement and shows measured execution details, so take particular care with writes and heavy workloads. Compare estimated and observed row counts. A large difference can suggest stale statistics, correlations between columns or a query shape that is difficult to estimate." },
      { heading: "Choose indexes for the workload", text: "Look at recurring predicates, joins and sort order before selecting an index. An index has a cost for writes, storage and maintenance. Test whether a narrower or composite index benefits actual query patterns, and verify that the improvement remains when parameters vary." },
      { heading: "Measure at the application boundary", text: "Track database time separately from network, connection-pool waiting and response serialization. Reduce unnecessary round trips as well as query work. Confirm improvements under representative concurrency and keep a baseline that can reveal future performance regressions." },
    ],
  },
  {
    slug: "service-to-service-zero-trust", category: "Cybersecurity",
    title: "Zero trust for service-to-service communication",
    description: "Build stronger workload identity and authorization without relying on network location as the only security boundary.",
    image: "/images/editorial/04.webp", alt: "Security operations workstation and hardware authentication equipment",
    sections: [
      { heading: "Identify the workload", text: "An internal network address does not tell you which application is calling a service or whether that application should be trusted. Establish workload identities that can be checked independently of the network location. Use short-lived credentials and managed rotation where the platform supports them." },
      { heading: "Separate authentication from permissions", text: "An authenticated workload is not automatically entitled to every API route. Define access around the required resource and operation, and check it at the service boundary. Avoid sharing administrator credentials between services simply because they are deployed together." },
      { heading: "Design for rotation and revocation", text: "Test certificate or token renewal before deployment and observe failures as credentials expire. Restrict access to secret stores, keep secrets out of application logs, and plan a procedure for revoking compromised credentials without restarting every service." },
      { heading: "Make the policy testable", text: "Include tests for allowed and denied calls, expired identity and accidental cross-environment access. Audit authorization failures and review service permissions when features change. A strong policy should remain understandable when a new engineer joins the team." },
    ],
  },
  {
    slug: "resilient-edge-computing", category: "Edge & IoT",
    title: "Building edge applications for unreliable networks",
    description: "Design local processing, buffered synchronization and recovery strategies when connectivity is intermittent or expensive.",
    image: "/images/editorial/05.webp", alt: "Embedded device and sensor wiring on an industrial workbench",
    sections: [
      { heading: "Separate local decisions from remote coordination", text: "Define what the device must continue to do during an outage and what can wait for a server response. Critical local operations should not depend on a network round trip. Keep a bounded local data store for events that need to be synchronized later." },
      { heading: "Handle backpressure at the source", text: "A disconnected device may produce more data than it can retain or send later. Decide how to prioritize events, compress or aggregate routine telemetry, and clearly report any dropped data. Unlimited retries and queues can eventually exhaust storage or battery." },
      { heading: "Synchronize without duplicates", text: "Use stable event identifiers, persist acknowledgement state, and resume interrupted transfers. Treat clock differences, repeated uploads and out-of-order arrival as expected conditions. Separate event occurrence time from the time at which the server receives it." },
      { heading: "Validate with realistic interruptions", text: "Test long disconnects, abrupt power loss, small storage capacity, certificate renewal and failed updates. Observe metrics on both the device and the server. Operational recovery matters as much as the happy-path demonstration." },
    ],
  },
  {
    slug: "distributed-tracing", category: "Cloud & DevOps",
    title: "Beyond dashboards: tracing the requests that fail",
    description: "Connect logs, metrics and distributed traces to isolate latency across services instead of guessing where a request went wrong.",
    image: "/images/editorial/06.webp", alt: "Engineer reviewing detailed application and data visualizations",
    sections: [
      { heading: "Start with a question", text: "A slow request may spend its time waiting for a database connection, an external dependency, a queue or a CPU-bound operation. A single average latency graph cannot usually distinguish these causes. Start with user-visible outcomes and map the services involved in delivering them." },
      { heading: "Propagate meaningful context", text: "Carry trace context across network calls and asynchronous work so related operations can be joined. Name spans for meaningful actions, record bounded attributes, and avoid introducing sensitive payloads or unbounded user identifiers into telemetry." },
      { heading: "Use each signal for its strength", text: "Metrics are useful for trends and alerting, traces reveal individual request paths, and structured logs provide diagnostic detail. Correlation identifiers connect the signals when an engineer investigates an incident. Sampling and retention policies should balance diagnostic value against costs and privacy." },
      { heading: "Review instrumentation during incidents", text: "When an investigation stalls, identify the missing signal rather than adding indiscriminate logging. Convert the finding into a targeted instrumentation change. Set a few actionable alerts tied to user experience and document the evidence needed to diagnose them." },
    ],
  },
  {
    slug: "frontend-performance-budgets", category: "Web Engineering",
    title: "Performance budgets for modern React applications",
    description: "Use real-user measurements, rendering analysis and bundle budgets to stop frontend performance regressions before release.",
    image: "/images/editorial/07.webp", alt: "Laptop showing application performance analysis",
    sections: [
      { heading: "Measure the experience users actually have", text: "Collect real-user performance measurements alongside laboratory tests. Segment results by device, connection and route; a fast developer laptop may conceal a slow experience on a lower-power mobile device. Examine loading, interaction responsiveness and layout shifts, rather than only a single aggregate score." },
      { heading: "Trace the critical rendering path", text: "Inspect network waterfalls and browser profiles to understand which work delays meaningful content. Large scripts, unnecessary hydration, render-blocking resources and oversized images require different fixes. Prioritize the bottleneck that dominates the measured experience." },
      { heading: "Limit JavaScript by route", text: "Use server rendering and code splitting where suitable, and avoid turning an entire page into a client component for one interactive control. Defer nonessential features, preserve layout dimensions for media, and verify that changes do not break keyboard access or navigation." },
      { heading: "Make the budget a team agreement", text: "Set route-specific budgets for assets and representative interaction performance. Compare them in continuous integration and investigate regressions with the same test configuration. A budget should guide engineering decisions rather than encourage optimizing scores at the expense of usability." },
    ],
  },
  {
    slug: "progressive-delivery", category: "Cloud & DevOps",
    title: "Releasing software safely with progressive delivery",
    description: "Reduce deployment risk through staged rollouts, meaningful health signals, feature flags and reversible changes.",
    image: "/images/editorial/08.webp", alt: "Developer workstation monitoring deployment operations",
    sections: [
      { heading: "Separate deployment from exposure", text: "Publishing a new binary and allowing every user to exercise a new feature are different operations. A feature flag can enable controlled exposure, while a canary deployment routes a limited share of traffic to a new version. Choose based on architecture and the failure you need to limit." },
      { heading: "Define the promotion criteria", text: "Compare error rates, latency, resource saturation and relevant business outcomes against a baseline. Make sure the comparison includes enough representative traffic and a sensible observation window. Avoid promoting a release merely because a process is running." },
      { heading: "Plan reversibility before rollout", text: "Database migrations and client compatibility can make reverting more complex than restoring a previous container. Prefer additive changes and compatible interfaces during rolling upgrades. Test the rollback procedure and identify changes that require a separate recovery plan." },
      { heading: "Keep flags and automation maintainable", text: "Record the owner, purpose and intended removal date for temporary flags. Automate routine checks but make the release state visible to operators. After promotion, verify the full deployment and remove obsolete rollout scaffolding when it is safe." },
    ],
  },
  {
    slug: "vector-search-costs", category: "AI Engineering",
    title: "The engineering trade-offs behind vector search at scale",
    description: "Balance retrieval quality, memory, build effort and query latency when deploying approximate nearest-neighbor search.",
    image: "/images/editorial/09.webp", alt: "Storage and processing hardware with drive indicators",
    sections: [
      { heading: "Define retrieval quality", text: "A vector index is not useful simply because it responds quickly. Define a representative set of queries and relevant results, then compare recall and latency across index configurations. Include the metadata filters and data distributions the application will encounter." },
      { heading: "Understand where resources go", text: "Vector dimensions, numeric representation, index structure and the number of records all affect storage and memory. Approximate search can reduce query work but may omit relevant neighbors. Build time, updates and operational complexity also matter when the corpus changes frequently." },
      { heading: "Evaluate filters as part of the workload", text: "A tenant or access filter can change result availability and search cost. Benchmark selective and broad filters rather than only unfiltered nearest-neighbor queries. Independently verify authorization on returned documents; a similarity score is not an access-control rule." },
      { heading: "Choose an operational envelope", text: "Track index size, query tail latency, retrieval quality and freshness. Decide how to rebuild or recover the index without losing the source data. Test alternative representations and retrieval strategies using the same workload before accepting a more expensive configuration." },
    ],
  },
  {
    slug: "api-contract-testing", category: "Quality Engineering",
    title: "Contract testing for APIs that evolve independently",
    description: "Catch breaking provider and consumer changes without running an entire distributed system for every pull request.",
    image: "/images/editorial/10.webp", alt: "Application test workspace with laptop and mobile devices",
    sections: [
      { heading: "Describe the dependency", text: "A consumer relies on specific requests, responses, status codes and semantics. A contract test captures these expectations and verifies that the provider still satisfies them. It complements unit tests and broader integration tests rather than replacing them." },
      { heading: "Test a meaningful response", text: "Avoid tying tests to incidental formatting or every field in a large response. Verify the values, required fields, error behavior and compatibility rules the consumer actually needs. Include boundary cases such as missing optional fields and denied operations." },
      { heading: "Coordinate independent releases", text: "Publish contract versions with the corresponding provider and consumer builds. Before deploying, confirm that versions likely to coexist are compatible. For a breaking API change, introduce a migration plan and retain the old contract until dependent consumers are ready." },
      { heading: "Keep end-to-end checks focused", text: "Contracts cannot establish that real infrastructure, authentication and business workflows all behave correctly together. Reserve representative end-to-end checks for critical journeys and use contracts to provide faster feedback about interface changes during development." },
    ],
  },
  {
    slug: "software-supply-chain", category: "Cybersecurity",
    title: "Securing the software supply chain from build to deployment",
    description: "Establish a clearer chain of trust through dependency inventory, reproducible builds, artifact signing and scoped CI credentials.",
    image: "/images/editorial/11.webp", alt: "Engineer monitoring infrastructure in a control room",
    sections: [
      { heading: "Know what enters the build", text: "Inventory direct and transitive dependencies, build tools and base images. Use lockfiles where appropriate, review dependency changes and obtain packages from approved sources. A software bill of materials provides a versioned inventory, but still needs vulnerability assessment and ownership." },
      { heading: "Constrain the build environment", text: "Give continuous integration jobs only the repository, artifact and deployment permissions they need. Separate untrusted pull-request builds from release signing and production credentials. Pin or verify critical build inputs and avoid exposing secrets in logs or generated artifacts." },
      { heading: "Verify what is deployed", text: "Record build provenance and sign artifacts where the ecosystem supports it. Verify the expected issuer, identity and artifact digest at deployment time. A signature proves a stated relationship to an artifact; it does not prove the code is free of vulnerabilities." },
      { heading: "Practice incident response", text: "Define how engineers identify affected releases, revoke compromised credentials and produce a corrected artifact. Review your dependency and deployment inventory during exercises. Maintain the ability to update vulnerable components without relying on an individual engineer's workstation." },
    ],
  },
  {
    slug: "multi-tenant-data-isolation", category: "Software Architecture",
    title: "Multi-tenant architecture without accidental data exposure",
    description: "Make tenant boundaries explicit across queries, caches, background jobs and resource identifiers in business software.",
    image: "/images/editorial/12.webp", alt: "Connected computing equipment and networking devices",
    sections: [
      { heading: "Choose an isolation model deliberately", text: "A shared database, separate schemas and separate databases offer different trade-offs in operations, cost and isolation. Document how the tenant is identified, how permissions are determined and what happens when a resource identifier from another tenant is supplied." },
      { heading: "Enforce boundaries below the interface", text: "Do not depend on frontend filtering for confidentiality. Bind server-side operations to an authorized tenant, including reads, writes, exports and bulk actions. Where supported, additional database-level controls can reduce the impact of mistakes in application queries." },
      { heading: "Follow data beyond the database", text: "Tenant context belongs in cache keys, background-job payloads, search indexes and object-storage paths. Verify access separately at each boundary, including pre-signed download URLs and asynchronous callbacks. Audit logs should carry useful tenant context without exposing sensitive content." },
      { heading: "Test cross-tenant failure cases", text: "Create two test tenants with intentionally similar resources and attempt valid operations using the other tenant's identifiers. Include privileged support workflows, exports and deletion jobs. Make isolation checks part of the release process whenever new resource types or APIs are introduced." },
    ],
  },
];

export const categories = ["All topics", ...new Set(articles.map(article => article.category))];
export function getReadingTime(article) {
  const words = [article.title, article.description, ...article.sections.flatMap(s => [s.heading, s.text])].join(" ").trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 180));
}
