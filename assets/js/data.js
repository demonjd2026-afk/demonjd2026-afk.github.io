// All site content lives here. Edit this file to update the portfolio.

export const GITHUB = "https://github.com/demonjd2026-afk/";
export const LINKEDIN = "https://www.linkedin.com/in/jayanth-dolai-7b115213a/";
export const SITE = "https://demonjd2026-afk.github.io/";

// Newest first. `v` is the release number shown in the changelog.
export const releases = [
  {
    v: "3.0",
    year: "2026",
    title: "Forward Deployed Engineer",
    org: "Optum / UnitedHealth Group",
    note: "Engineering inside the problem: close to the people who use the software, shipping until it works in production.",
    current: true,
  },
  {
    v: "2.0",
    year: "2025",
    title: "Senior Software Engineer",
    org: "Optum / UnitedHealth Group",
    note: "",
  },
  {
    v: "1.0",
    year: "2020",
    title: "Software Engineer",
    org: "Optum / UnitedHealth Group",
    note: "",
  },
  {
    v: "0.1",
    year: "2015 to 2019",
    title: "B.Tech, Computer Science and Engineering",
    org: "National Institute of Technology, Tiruchirappalli",
    note: "",
  },
];

// kind: moved | built | secured | upgraded
export const shipped = [
  { kind: "moved", from: "OpenShift", to: "HCC Kubernetes" },
  { kind: "moved", from: "Java 11", via: "17", to: "Java 21" },
  { kind: "moved", from: "On-prem JFrog Artifactory", to: "Artifactory SaaS" },
  { kind: "moved", from: "Mainframe jobs", to: "Apache Airflow" },
  { kind: "moved", from: "On-prem data", to: "Azure", with: "Data Factory, Databricks, Power BI" },
  { kind: "moved", to: "Spring Boot migrations" },
  { kind: "moved", to: "MongoDB migrations" },
  { kind: "built", to: "Vulnerability remediation tool for CodeQL findings" },
  { kind: "built", to: "ARU Facets file loader processing tool" },
  { kind: "secured", to: "Cloud code vulnerability remediation" },
  { kind: "upgraded", to: "Lumina, the file tracking tool" },
];

// Top of the stack first.
export const stack = [
  { layer: "Interface", items: ["React JS"] },
  { layer: "Services", items: ["Java", "Python"] },
  { layer: "Data", items: ["Oracle SQL", "PostgreSQL", "MongoDB", "Microsoft SQL Server"] },
  { layer: "Platform", items: ["Kubernetes", "JFrog Artifactory", "Apache Airflow"] },
];

export const exploring = ["Agentic AI", "LLMs", "AI skills", "Machine learning", "Microsoft Fabric"];

export const fde = {
  title: "Forward Deployed Engineer",
  org: "UnitedHealth Group, Cohort 5",
  note: "Completed October 2026, one of 30 participants selected from India.",
};

export const certs = [
  {
    co: "Microsoft",
    hue: 212,
    items: [
      { n: "Frontier Transformation Engineer: TITAN", code: "TITAN", d: "Sep 2026" },
      { n: "Agentic AI Business Solutions Architect", code: "AGENTIC", d: "Sep 2026" },
      { n: "Azure AI Apps and Agents Developer Associate", code: "AI APPS", d: "Sep 2026" },
      { n: "GitHub Copilot", code: "COPILOT", d: "Jul 2026" },
      { n: "Applied Skills: Streamline business workflows with AI chat", code: "AI SKILL", d: "Jul 2026" },
      { n: "SQL AI Developer Associate", code: "DP-800", d: "Jun 2026" },
      { n: "Azure Databricks Data Engineer Associate", code: "AZ DBX", d: "May 2026" },
      { n: "Fabric Analytics Engineer Associate", code: "DP-600", d: "May 2026" },
      { n: "Fabric Data Engineer Associate", code: "DP-700", d: "Apr 2026" },
      { n: "Azure Data Fundamentals", code: "DP-900", d: "Mar 2026" },
      { n: "Azure Fundamentals", code: "AZ-900", d: "" },
    ],
  },
  {
    co: "Databricks",
    hue: 12,
    items: [
      { n: "Certified Data Engineer Associate", code: "DEA", d: "Apr 2026" },
      { n: "Certified Generative AI Engineer Associate", code: "GEN AI", d: "Apr 2026" },
      { n: "Databricks Fundamentals", code: "FUND", d: "Feb 2026" },
      { n: "Generative AI Fundamentals", code: "GAI-F", d: "Feb 2026" },
    ],
  },
  {
    co: "Oracle",
    hue: 350,
    items: [
      { n: "Oracle Cloud Infrastructure Certified Foundations Associate", code: "OCI", d: "Jul 2026" },
      { n: "Agentic AI Foundations Associate", code: "AGENT", d: "Jun 2026" },
    ],
  },
  {
    co: "Astronomer",
    hue: 268,
    items: [{ n: "Apache Airflow 3 Fundamentals", code: "AIRFLOW", d: "Apr 2026" }],
  },
  {
    co: "Snowflake",
    hue: 192,
    items: [{ n: "Snowflake University Platform Skills Badge", code: "SNOW", d: "May 2026" }],
  },
  {
    co: "DataExpert.io",
    hue: 42,
    items: [{ n: "The Rise of the AI Data Engineer Boot Camp", code: "BOOT", d: "Aug 2026" }],
  },
];

export const hackathons = [
  {
    n: "Ledgerline",
    dom: "FinTech",
    org: "PayPal",
    t: "A revenue-operations agent for PayPal merchants: an event-sourced ledger, reconciliation, and policy-gated agent actions.",
    repo: "ledgerline",
    c: "#ffb23e",
  },
  {
    n: "KhetSat",
    dom: "AgriTech",
    org: "NASA",
    t: "Turns NASA climate and soil data into district-level crop and sowing guidance, in Telugu, Hindi and English.",
    repo: "khetsat",
    c: "#5fd68a",
  },
  {
    n: "Precedent",
    dom: "Work management",
    org: "Atlassian",
    t: "A decision-memory app for Jira that captures decisions from comments and flags work that contradicts them.",
    repo: "precedent",
    c: "#6fa8ff",
  },
  {
    n: "Spark Gate",
    dom: "AI tooling",
    org: "Meta",
    t: "A CI gate for model upgrades: replays recorded traces across model versions, diffs behaviour and returns a verdict.",
    repo: "spark-gate",
    c: "#ff5a47",
  },
  {
    n: "Truecast",
    dom: "Sports media",
    org: "Microsoft",
    t: "A multi-agent broadcast crew that produces verified, explainable match narratives.",
    repo: "truecast",
    c: "#b48cff",
  },
  {
    n: "Clausewright",
    dom: "LegalTech",
    org: "HackIndia",
    t: "AI contract drafting with a milestone escrow bound to the contract text.",
    repo: "ai-for-lawyers-hackathon-clausewright",
    c: "#e9c9a0",
  },
  {
    n: "knotwatch",
    dom: "Embedded systems",
    org: "QNX",
    t: "A real-time systems entry built for QNX and verified on the QEMU emulator.",
    repo: "knotwatch",
    c: "#ff8f3d",
  },
];

export const contests = [
  {
    n: "Fabric Ontology Innovation Contest",
    t: "Entry: Beyond Time Management, an ontology for personal energy.",
    award: "Judges' Favorite",
    url: "https://community.fabric.microsoft.com/discussions/fiq_fabric_iq_gallery/beyond-time-management-an-ontology-for-personal-energy/5176511#M18",
  },
  {
    n: "Data Kicks shoe design contest",
    t: "“Dark Mode”: raw data points on one shoe, joined into a constellation on the other.",
    url: "https://community.fabric.microsoft.com/discussions/ac_datakicks/dark-mode-%E2%80%94-raw-data-on-the-left-insight-on-the-right/5429034",
  },
  {
    n: "Power BI Dataviz World Champs 2026 and 2027",
    t: "Competitive data visualisation, Barcelona 2026 and FabCon Atlanta 2027.",
    url: "https://community.fabric.microsoft.com/discussions/pbi_contestsgallery/pk-select--the-41st-hotel-one-new-hotel-or-forty-better-ones/5426003",
    linkLabel: "View the 2027 entry",
  },
  {
    n: "Databricks Genie-Powered App Challenge",
    t: "Care Value Navigator: hospital cost and quality questions answered through a Genie agent.",
  },
];

export const projects = [
  {
    n: "GridSense",
    c: "#ffb23e",
    t: "Carbon-aware energy grid intelligence: streaming ingestion, load forecasting and a briefing agent, deployed with Terraform and GitHub Actions.",
    tags: ["Spark Streaming", "LightGBM", "Terraform", "GitHub Actions"],
    repo: "gridsense",
    live: "https://gridsense-carbon.streamlit.app",
  },
  {
    n: "GlobalWatch",
    c: "#4fb8ff",
    t: "World air quality intelligence: batch and real-time feeds from 30 countries, hazard alerting and an assistant that answers questions over the data.",
    tags: ["Microsoft Fabric", "KQL", "MLflow", "Streamlit"],
    repo: "globalwatch-fabric",
    live: "https://globalwatch-fabric.streamlit.app",
  },
  {
    n: "NYC Mobility",
    c: "#ff5a47",
    t: "Transit intelligence for New York: around 2,150 live MTA events a second, anomaly scoring and a natural-language query chat.",
    tags: ["Eventstream", "KQL", "Direct Lake", "Streamlit"],
    repo: "nyc-mobility-fabric",
    live: "https://nyc-mta-realtime-ai.streamlit.app",
  },
  {
    n: "ClinicalFlow",
    c: "#5fd68a",
    t: "Healthcare claims platform on 150M+ synthetic claim rows, with dev, staging and prod environments shipped through CI/CD.",
    tags: ["Azure Databricks", "Unity Catalog", "Asset Bundles", "GitHub Actions"],
    repo: "clinicalflow",
  },
];
