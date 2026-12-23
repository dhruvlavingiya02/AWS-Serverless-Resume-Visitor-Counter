# AWS Serverless Resume & Visitor Counter

A personal portfolio website hosted on AWS with a serverless visitor counter.

## Live Website
https://d35lv3d7i1r6g2.cloudfront.net

## Project Overview
This project demonstrates how to build and deploy a serverless portfolio website using AWS services. The website is hosted on Amazon S3 and delivered securely through Amazon CloudFront. A visitor counter tracks website visits using AWS Lambda, API Gateway, and DynamoDB.

## AWS Services Used
- **Amazon S3:** Stores and hosts portfolio website files.
- **Amazon CloudFront:** Provides global content delivery and HTTPS.
- **Origin Access Control (OAC):** Secures access between CloudFront and S3.
- **Amazon API Gateway:** Provides the visitor counter API endpoint.
- **AWS Lambda:** Runs Python code to update the visitor count.
- **Amazon DynamoDB:** Stores the visitor count.

## Architecture

Visitor → CloudFront → S3 (Portfolio Website)

Visitor Counter:
Website → API Gateway → Lambda → DynamoDB

## Project Features
- Personal portfolio website
- Responsive website design
- HTTPS through CloudFront
- Serverless visitor counter
- DynamoDB-based visitor tracking
- Secure S3 access using OAC

## Repository Structure
- `index.html` – Homepage
- `about.html` – About page
- `projects.html` – Projects page
- `skills.html` – Skills page
- `contact.html` – Contact page
- `style.css` – Website styling
- `script.js` – Frontend JavaScript
- `assets/` – Images and other website assets
- `lambda/lambda_function.py` – Python Lambda function

## What I Learned
- Static website hosting using Amazon S3
- CloudFront distribution and HTTPS configuration
- Securing S3 with Origin Access Control
- Building serverless applications using Lambda
- Creating APIs with API Gateway
- Storing and updating data in DynamoDB
- Integrating frontend JavaScript with AWS services

## Developer
**Dhruv Lavingiya**

- GitHub: https://github.com/dhruvlavingiya0202-lang
- LinkedIn: https://www.linkedin.com/in/dhruv-soni-2b5743246/

Status: AWS deployment temporarily inactive.
The source code and deployment instructions are available in this repository.

