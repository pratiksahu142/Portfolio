import cba from '../assets/workexperience/cba.png'
import statestreet from "../assets/workexperience/statestreet.png"
import barclays from "../assets/workexperience/barclays.png"
import morganstanley from "../assets/workexperience/morganstanley.png"

export const experience = [
    {
        id: 5,
        name: "Amazon",
        role: "Software Development Engineer II",
        duration: "September 2024 – Present · Seattle, WA",
        responsibilities: [
            "Designed and launched a distributed AI platform for sellers, combining fine-tuned language models, model-based evaluation, guardrails and predictive models.",
            "Scaled Amazon Bedrock inference across AWS accounts and used ECS and SQS to process traffic spikes. Added automated load tests and CloudWatch monitoring.",
            "Reduced data retrieval time from 8 seconds to 500 milliseconds by redesigning the serving layer with DynamoDB.",
            "Deployed product selection models across two AWS regions, improving recommendation accuracy by 15%. Built self-service tooling that cut the time to launch ML features by 85%.",
            "Built privacy-compliant pipelines for 10M+ customer records. Reduced data latency from 3 hours to 20 minutes and recovered 15% of previously dropped records."
        ]
    },
    {
        id: 4,
        src: statestreet,
        name: "Charles River Development (State Street)",
        role: "Software Engineer Co-op",
        duration: "July 2023 – December 2023",
        responsibilities: [
            "Built a Django portal that reduced client onboarding errors by 70%.",
            "Developed REST APIs for scheduling data and automated Windows server deployments with Python."
        ]
    },
    {
        id: 3,
        src: morganstanley,
        name: "Morgan Stanley via Wissen Technology",
        role: "Software Engineer (Consultant)",
        duration: "February 2022 – August 2022 · Bengaluru, India",
        responsibilities: [
            "Built an event-driven workflow in Java and Spring Integration to notify users when trades executed.",
            "Raised test coverage from 35% to 85% with JUnit tests and SonarQube reporting."
        ]
    },
    {
        id: 2,
        src: cba,
        name: "Commonwealth Bank of Australia",
        role: "Software Engineer",
        duration: "January 2021 – January 2022 · Bengaluru, India",
        responsibilities: [
            "Built Kafka producers and consumers with Spring Integration for real-time sanctions checks on retail banking transactions.",
            "Increased release automation by 25% with TeamCity and UrbanCode pipelines. Cut manual effort by 30% through automated versioning and GitFlow."
        ]
    },
    {
        id: 1,
        src: barclays,
        name: "Barclays",
        role: "Graduate Analyst – Backend Developer",
        duration: "August 2018 – December 2020 · Pune, India",
        responsibilities: [
            "Migrated 13 legacy services to containerized Spring Boot microservices on OpenShift without downtime.",
            "Separated command and query processing using CQRS and ActiveMQ, improving performance and scalability by 40%.",
            "Automated Jenkins jobs with Groovy to speed up releases by 25% and mentored five new team members."
        ]
    }
]
