import graphQLProject from "../assets/portfolio/graphQLProject.png"
import stockApp from "../assets/portfolio/stockApp.png"
import inventoryManagement from "../assets/portfolio/inventoryManagement.png"
import urlShortener from "../assets/portfolio/url-shortener.png"

export const projects = [
    {
        id: 6,
        src: urlShortener,
        codeurl: "https://github.com/pratiksahu142/url-shortener-aws",
        name: "Serverless URL Shortener",
        description: "A serverless link shortener built with AWS Lambda, API Gateway and DynamoDB."
    },
    {
        id: 3,
        src: inventoryManagement,
        codeurl: "https://github.com/pratiksahu142/inventory-management-system",
        name: "Inventory Management Application",
        description: "An inventory system built with Spring Boot and React that uses circuit breakers to handle service failures."
    },
    {
        id: 1,
        src: stockApp,
        name: "Stock Management",
        description: "A Java Swing desktop application that applies object-oriented design patterns to stock management.",
    },
    {
        id: 5,
        src: graphQLProject,
        codeurl: "https://github.com/pratiksahu142/graphql-project-management-project",
        name: "Project Management GraphQL App",
        description: "A React project tracker backed by a Node.js GraphQL API and MongoDB."
    }
]
