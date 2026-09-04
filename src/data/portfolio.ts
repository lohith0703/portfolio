import { Brain, Code, Database, Layers, Server, Terminal } from "lucide-react"

export const personalDetails = {
    name: "Lohith Chennaboina",
    title: "Data Engineer",
    titles: ["Data Engineer", "Aspiring ML Engineer", "Aspiring AI Engineer"],
    tagline: "Computer Science graduate student building the data infrastructure that real ML and AI systems depend on.",
    bio: `Hey! I'm Lohith, a Computer Science graduate student at the University of Cincinnati, specializing in Data Engineering and Machine Learning. I'm building my portfolio one real project at a time, starting with data engineering, since that's the foundation everything else (ML, AI) actually depends on. My first project processes real e-commerce transaction data end-to-end: ingestion, cleaning, feature engineering, orchestration with Apache Airflow, and storage in PostgreSQL. I care about getting the fundamentals right, real data, real bugs, real fixes, rather than skipping straight to the flashy parts. Currently expanding into machine learning and AI as the next layers of the stack.`,
    socials: {
        github: "https://github.com/lohith0703",
        linkedin: "https://linkedin.com/in/lohith-chennaboina-a086452b8",
        email: "lohithch0703@gmail.com",
        other: [],
    },
}

export const skills = [
    {
        category: "Programming",
        items: ["Python", "SQL", "Bash"],
        icon: Code,
    },
    {
        category: "Data Engineering",
        items: ["Pandas", "Apache Airflow", "PostgreSQL", "ETL/ELT Design", "Data Validation", "PySpark (learning)"],
        icon: Database,
    },
    {
        category: "Machine Learning",
        items: ["Scikit-learn", "XGBoost", "Feature Engineering", "Model Evaluation"],
        icon: Brain,
    },
    {
        category: "Deep Learning",
        items: ["Neural Networks", "CNNs", "RNNs/LSTMs", "TensorFlow/Keras"],
        icon: Layers,
    },
    {
        category: "Tools & Practices",
        items: ["Git", "GitHub", "REST APIs", "Linux/Unix", "Jupyter Notebook"],
        icon: Terminal,
    },
    {
        category: "Databases & Cloud",
        items: ["PostgreSQL", "MySQL", "MongoDB", "GCP (learning)"],
        icon: Server,
    },
]

export const experience = [
    {
        company: "Yami Agri Tech Pvt. Ltd.",
        role: "Software Engineer Intern",
        logo: "",
        duration: "Jan 2025 - Jun 2025",
        location: "Hyderabad, India",
        description: [
            "Developed Python-based data validation and automation workflows to process application data, identify inconsistent records, and automate recurring quality checks across backend systems.",
            "Built and tested REST API integrations, validating structured request/response data and troubleshooting data-transfer and backend processing failures.",
            "Analyzed application and Linux system logs to trace recurring errors, abnormal patterns, and data-flow issues across production workflows.",
            "Created reusable validation and testing procedures and supported deployment and technical documentation to improve reliability and maintainability of application workflows.",
        ],
        tech: ["Python", "REST APIs", "Linux", "Data Validation"],
    },
]

export const projects = [
    {
        title: "Customer 360 Data Pipeline",
        tech: ["Python", "Pandas", "PostgreSQL", "Apache Airflow", "pytest", "Git"],
        description: "An end-to-end data engineering pipeline that turns real, raw e-commerce orders (99K+ from the Olist dataset) into analytics-ready Customer 360 profiles for 4,675 real customers, RFM scoring, avg order value, tenure, category affinity, and engagement tiers, cleaned, validated, orchestrated with Airflow, and loaded into PostgreSQL.",
        links: {
            github: "https://github.com/lohith0703/customer360-pipeline",
            demo: "#",
        },
    },
    {
        title: "Customer Churn & Lifetime Value Model",
        tech: ["Scikit-learn", "XGBoost", "Python"],
        description: "In progress - a machine learning project built on top of the Customer 360 features, predicting churn risk and customer lifetime value from real recency, frequency, and spend data.",
        links: {
            github: "#",
            demo: "#",
        },
    },
    {
        title: "Natural-Language Customer Insights Assistant",
        tech: ["LLM APIs", "RAG", "SQL Generation"],
        description: "Planned - an LLM-powered assistant that answers natural-language questions about customer segments by querying structured data directly, built on top of the Customer 360 pipeline.",
        links: {
            github: "#",
            demo: "#",
        },
    },
]

export const publications: {
    title: string
    conference: string
    description: string
    link: string
}[] = []

export const education = [
    {
        degree: "Master of Engineering, Computer Science",
        school: "University of Cincinnati",
        logo: "",
        details: "GPA: 4.0 / 4.0",
        duration: "Aug 2025 - Present",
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
