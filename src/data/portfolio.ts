import { Brain, Code, Database, Layers, Server, Terminal } from "lucide-react"

export const personalDetails = {
    name: "Lohith Chennaboina",
    title: "Data Engineer",
    titles: ["Data Engineer", "Analytics Engineer", "Applied AI Developer"],
    tagline: "Building reliable data pipelines, analytics platforms, and applied AI systems.",
    bio: `I am pursuing a Master of Engineering in Computer Science at the University of Cincinnati and working as a Data Engineering Intern in the College of Nursing. My interests span batch and streaming data pipelines, cloud lakehouses, analytics engineering, and unstructured data retrieval. I also co-authored undergraduate research on cardiovascular disease detection in ECG images.`,
    socials: {
        github: "https://github.com/lohith0703",
        linkedin: "https://linkedin.com/in/lohith-chennaboina-a086452b8",
        email: "lohithch0703@gmail.com",
        other: [],
    },
}

export const skills = [
    { category: "Languages", items: ["Python", "SQL", "Java"], icon: Code },
    { category: "Data Engineering", items: ["PySpark", "Apache Spark", "Kafka", "Apache Iceberg", "Airflow", "dbt", "ETL/ELT"], icon: Database },
    { category: "Cloud & Databases", items: ["Snowflake", "PostgreSQL", "Redis", "SQLite", "DuckDB", "pgvector", "S3-Compatible Storage"], icon: Server },
    { category: "Analytics & Modeling", items: ["Pandas", "NumPy", "Streamlit", "Plotly", "Dimensional Modeling", "Star Schema"], icon: Layers },
    { category: "AI/ML & Backend", items: ["XGBoost", "scikit-learn", "Feast", "Transformers", "ONNX", "FastAPI", "REST APIs"], icon: Brain },
    { category: "DevOps & Tools", items: ["Docker", "Git", "GitHub Actions", "CI/CD", "pytest", "Linux", "Prometheus", "Grafana"], icon: Terminal },
]

export const experience = [
    {
        company: "University of Cincinnati – College of Nursing",
        role: "Data Engineering Intern",
        logo: "",
        duration: "Oct 2026 - Present",
        location: "Cincinnati, OH",
        description: [
            "Support clinical and academic data extraction, transformation, validation, and reconciliation within eMedley.",
            "Analyze historical student and clinical placement records to identify missing information, inconsistencies, and data quality issues.",
            "Identify API-driven extraction and workflow automation opportunities to streamline data management and reporting.",
            "Collaborate with academic operations and clinical placement teams on data processing and reporting solutions.",
        ],
        tech: ["eMedley", "Data Validation", "ETL", "Workflow Automation", "Reporting"],
    },
]

export const projects = [
    {
        title: "NexusLake – Enterprise Cloud Lakehouse & Analytics Platform",
        tech: ["Python", "SQL", "PySpark", "Apache Iceberg", "Snowflake", "dbt", "Airflow", "Docker", "Streamlit"],
        description: "Medallion lakehouse processing 112K+ synthetic records. Watermark-based incremental ingestion extracted 99.85% fewer rows in a demonstrated batch. Includes 11 dbt models, 14 validation rules, 53 Python and dbt tests, and a public analytics snapshot with custom dataset uploads.",
        links: { github: "https://github.com/lohith0703/nexuslake-data-platform", demo: "https://nexuslake-data-platform.streamlit.app/" },
    },
    {
        title: "Real-Time Adaptive Fraud Intelligence Platform",
        tech: ["Python", "Kafka", "Redis", "PostgreSQL", "Feast", "XGBoost", "FastAPI", "Docker"],
        description: "Streaming transaction architecture and stateful feature engineering for fraud analytics on 6.36M synthetic transactions. Model evaluation achieved 80% recall and 0.797 PR-AUC. Includes Prometheus, Grafana, and automated CI.",
        links: { github: "https://github.com/lohith0703/fraud-intelligence-platform", demo: "" },
    },
    {
        title: "CortexIQ – Enterprise Document Intelligence Platform",
        tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Transformers", "ONNX", "Docker"],
        description: "PDF and DOCX ingestion with 384-dimensional embeddings, hybrid keyword and semantic retrieval, Reciprocal Rank Fusion, cross-encoder reranking, and user-scoped access. Cloud-hosted platform with 111 reported passing backend tests.",
        links: { github: "https://github.com/lohith0703/cortexiq-ai", demo: "" },
    },
]

export const publications: {
    title: string
    conference: string
    description: string
    link: string
}[] = [
    {
        title: "Detection of Cardiovascular Diseases in ECG Images Using Machine Learning and Deep Learning Techniques",
        conference: "Frontiers in Collaborative Research · Vol. 2, Issue 3 · September 2024",
        description: "Undergraduate research at CVR College of Engineering. Third author; contributed to methodology development and validation of SSD MobileNet V2 for cardiovascular disease detection in 12-lead ECG images. The paper reports 97.5% accuracy and a 97.15% F1-score; these are study results, not clinical validation.",
        link: "https://www.macawpublications.com/Journals/index.php/FCR/article/view/50",
    },
]

export const education = [
    {
        degree: "Master of Engineering, Computer Science",
        school: "University of Cincinnati",
        logo: "",
        details: "GPA: 4.0 / 4.0",
        duration: "Aug 2025 - Apr 2027 (expected)",
        location: "Cincinnati, OH, USA",
    },
    {
        degree: "Bachelor of Technology, Computer Science",
        school: "CVR College of Engineering",
        logo: "",
        details: "GPA: 3.14 / 4.0",
        duration: "Aug 2021 - Apr 2025",
        location: "Hyderabad, India",
    },
]
