# Backend API Development - Student Management API

## Project Overview

This project is a simple Backend API developed using Node.js and Express.js. The API handles student data and demonstrates basic backend development concepts such as creating API endpoints, handling user requests, validating input data, and sending appropriate responses.

## Objective

Develop a backend API that:

* Creates GET and POST endpoints
* Handles user input and responses
* Validates data before processing
* Demonstrates server-side application logic

## Technologies Used

* Node.js
* Express.js
* VS Code
* Thunder Client

## Project Structure
File name /
├── server.js
├── package.json

## Installation

### Step 1: Initialize Project
bash
npm init -y

### Step 2: Install Dependencies
bash
npm install express

### Step 3: Run Server
bash
node server.js
Server starts at:
http://localhost:3000
## API Endpoints

### 1. GET Students

**Endpoint**
GET /students
**URL**
http://localhost:3000/students
**Response**
json
[
  {
    "id": 1,
    "name": "Thanu",
    "course": "Full Stack"
  }
]

### 2. Add Student

**Endpoint**
POST /students


**URL**
http://localhost:3000/students
**Request Body**
json
{
  "id": 2,
  "name": "Rahul",
  "course": "Backend Development"
}

**Success Response**
json
{
  "message": "Student Added Successfully",
  "student": {
    "id": 2,
    "name": "Rahul",
    "course": "Backend Development"
  }
}

## Validation

The API validates whether all required fields are provided.

Required fields:

* id
* name
* course

### Invalid Request Example
json
{
  "id": 2,
  "name": "Rahul"
}

### Error Response
json
{
  "message": "All fields are required"
}

## HTTP Status Codes Used

| Status Code | Description                    |
| ----------- | ------------------------------ |
| 200         | Successful GET Request         |
| 201         | Resource Created Successfully  |
| 400         | Bad Request / Validation Error |

## Features

* Create API endpoints
* Retrieve student data
* Add new student records
* Validate user input
* Return JSON responses
* Use proper HTTP status codes

## Testing

The API was tested using Thunder Client in Visual Studio Code.

## Learning Outcomes

Through this project, the following concepts were learned:

* Backend Development
* REST API Fundamentals
* Express.js Framework
* Request and Response Handling
* JSON Data Processing
* Input Validation
* HTTP Methods (GET, POST)
* HTTP Status Codes

## Conclusion

This project demonstrates the implementation of a basic REST API using Node.js and Express.js. It successfully handles client requests, validates data, and returns appropriate responses, providing a strong foundation for advanced backend development.
