# Architecture (2022–2023 design)

```mermaid
flowchart LR
  T[Twitter API] --> K[Kafka]
  Z[ZooKeeper] --- K
  K --> L[Local Ubuntu / Docker]
  L -->|JSON| D[Django / MySQL on GCP]
  D -->|Logs and images| H[Hadoop / Spark master and worker]
  H -->|Processed data| D
  U[User] --> D
```

Original design included MongoDB and MySQL in the local environment. Hadoop/Spark deployment and end-to-end integration are not verified by the supplied source archive.

![ERD](../assets/erd.webp)
