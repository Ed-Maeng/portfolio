// Everything the page says lives here. Edit this file to update the site.
// Wrap words in **double asterisks** to make them stand out.

export const profile = {
  name: 'Edward Maeng',
  role: 'Software Engineer',
  email: 'edwardmaeng7@gmail.com',
  location: 'California',
  timeZone: 'America/Los_Angeles',
  resume: '/resume.pdf',
  github: 'https://github.com/Ed-Maeng',
  linkedin: 'https://www.linkedin.com/in/edward-maeng/',
  headline:
    'I build large-scale distributed systems and cloud data infrastructure.',
  headlineNow: 'Now working on BigQuery and Apache Iceberg.',
  about: [
    "My focus is on lakehouse architectures, data platforms, and scalable storage systems. I'm passionate about designing reliable, high-performance infrastructure that enables efficient data management, processing, and analytics at scale.",
    "Throughout my career at **Google**, **Microsoft**, and **VMware**, I've worked on distributed data platforms at petabyte scale, building and scaling infrastructure that powers enterprise cloud services, analytics, and AI workloads.",
  ],
};

export type Job = {
  company: string;
  role: string;
  place: string;
  mode: string;
  dates: string;
  summary: string;
  highlights: string[];
  tech: string[];
};

export const jobs: Job[] = [
  {
    company: 'Google',
    role: 'Software Engineer',
    place: 'Sunnyvale, CA',
    mode: 'On-site',
    dates: 'Aug 2026 – Now',
    summary: 'Metadata and table maintenance for Apache Iceberg in BigQuery.',
    highlights: [
      'Work on an open lakehouse where BigQuery and open-source engines read and write the same Apache Iceberg tables.',
      'Work on a platform managing **500 PB** of data.',
      'Develop automated table maintenance, including storage coalescing, data and metadata garbage collection, and snapshot expiration.',
      'Build observability for system health and on-call response.',
    ],
    tech: [
      'Java',
      'C++',
      'Python',
      'Spark',
      'BigQuery',
      'Iceberg',
      'Spanner',
      'Dremel',
      'GCS',
    ],
  },
  {
    company: 'Microsoft',
    role: 'Software Engineer',
    place: 'Los Angeles, CA',
    mode: 'Remote',
    dates: 'Mar 2024 – Aug 2026',
    summary:
      'Data platform for large-scale ML, feature, and analytics workloads in CoreAI.',
    highlights: [
      'Led 5+ end-to-end platform initiatives for large-scale ML, feature, and analytics workloads.',
      'Optimized distributed data and feature pipelines processing **300+ TB daily**.',
      'Designed and built a near-real-time pipeline ingesting **2 billion events daily** for Copilot model training.',
      'Developed monitoring, alerting, and observability frameworks for 24/7 high-throughput data infrastructure.',
      'Supported production reliability across **1,000+ HDInsight nodes**, caches, and databases.',
    ],
    tech: [
      'Scala',
      'C#',
      'Python',
      'Spark',
      'Redis',
      'Azure',
      'Databricks',
      'Cosmos DB',
      'Azure Functions',
      'Kusto',
      'OpenTelemetry',
    ],
  },
  {
    company: 'VMware',
    role: 'Software Engineer',
    place: 'Los Angeles, CA',
    mode: 'Remote',
    dates: 'Jul 2022 – Jan 2024',
    summary:
      'Core data pipelines for the CloudHealth cloud management platform.',
    highlights: [
      'Developed and maintained core data pipelines producing **2+ billion cloud assets daily**.',
      'Designed GraphQL APIs and pipeline changes for an account status service covering **500,000+ accounts**.',
      'Modernized a CSV pipeline processing hundreds of thousands of artifacts daily on Kubernetes and AWS.',
      'Supported 7 microservices through on-call rotation.',
    ],
    tech: [
      'Ruby',
      'Java',
      'Python',
      'Kafka',
      'Redis',
      'MySQL',
      'GraphQL',
      'Kubernetes',
      'AWS',
    ],
  },
];

export const stack = [
  {
    title: 'Languages',
    items: ['Java', 'C++', 'Python', 'Scala', 'C#', 'Ruby', 'TypeScript'],
  },
  {
    title: 'Data systems',
    items: [
      'Iceberg',
      'BigQuery',
      'Spanner',
      'Dremel',
      'GCS',
      'Spark',
      'Kafka',
      'Databricks',
      'Cosmos DB',
      'Redis',
      'MySQL',
      'MongoDB',
      'GraphQL',
    ],
  },
  {
    title: 'Cloud and tools',
    items: [
      'GCP',
      'Azure',
      'Azure Functions',
      'AWS',
      'Kubernetes',
      'Terraform',
      'Docker',
      'OpenTelemetry',
      'Jenkins',
      'Git',
    ],
  },
];

export const education = {
  school: 'University of California, Berkeley',
  degree: 'B.S. in Electrical Engineering and Computer Sciences',
};
