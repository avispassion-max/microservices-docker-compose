
# Microservices Task – Docker Compose Solution

## 1. Project Overview

This project demonstrates a microservices architecture using Node.js, Express.js, Docker and Docker Compose.

The application consists of four independent services:

1. User Service
2. Product Service
3. Order Service
4. Gateway Service

The Gateway Service communicates with the other three services through a private Docker bridge network using Docker Compose service names.

## 2. Technologies Used

- Node.js
- Express.js
- Docker
- Docker Compose
- REST APIs
- Git and GitHub

## 3. Project Structure

```text
Microservices-Docker-Compose/
│
├── docker-compose.yml
│
├── user-service/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── product-service/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── order-service/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── gateway-service/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── screenshots/
│
└── README.md
```

## 4. Prerequisites

Install the following software:

- Docker Desktop or Docker Engine
- Docker Compose
- Git
- Web browser

Verify installation:

```bash
docker --version
docker compose version
git --version
```

## 5. Start the Application

Open the terminal in the project root directory.

Build and start all services:

```bash
docker compose up --build -d
```

Check running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f
```

## 6. Microservices Endpoints

| Service | URL | Port |
|---|---|---|
| User Service | http://localhost:3000/users | 3000 |
| Product Service | http://localhost:3001/products | 3001 |
| Order Service | http://localhost:3002/orders | 3002 |
| Gateway Service | http://localhost:3003/api | 3003 |

### User Service

Endpoint:

```text
GET http://localhost:3000/users
```

Sample response:

```json
[
  {
    "id": 1,
    "name": "Aarav Sharma",
    "email": "aarav@example.com"
  },
  {
    "id": 2,
    "name": "Priya Patel",
    "email": "priya@example.com"
  }
]
```

### Product Service

Endpoint:

```text
GET http://localhost:3001/products
```

Sample response:

```json
[
  {
    "id": 101,
    "name": "Laptop",
    "price": 55000
  },
  {
    "id": 102,
    "name": "Headphones",
    "price": 2500
  }
]
```

### Order Service

Endpoint:

```text
GET http://localhost:3002/orders
```

Sample response:

```json
[
  {
    "id": 1001,
    "userId": 1,
    "productId": 101,
    "quantity": 1,
    "status": "PLACED"
  },
  {
    "id": 1002,
    "userId": 2,
    "productId": 102,
    "quantity": 2,
    "status": "SHIPPED"
  }
]
```

## 7. API Gateway Testing

The Gateway Service provides a single entry point to access all microservices.

Gateway Users:

```text
http://localhost:3003/api/users
```

Gateway Products:

```text
http://localhost:3003/api/products
```

Gateway Orders:

```text
http://localhost:3003/api/orders
```

## 8. Health Check Endpoints

```text
http://localhost:3000/health
http://localhost:3001/health
http://localhost:3002/health
http://localhost:3003/health
```

Each endpoint returns the service name and health status.

## 9. Docker Architecture

```text
             Browser / Client
                    |
                    |
              Gateway Service
                 Port 3003
                    |
          Docker Bridge Network
             /      |      \
            /       |       \
           /        |        \
     User Service Product   Order
       :3000       :3001    :3002
```

All services run independently in Docker containers.

The Gateway uses Docker Compose service names to communicate with the other containers.

## 10. Screenshots

### 10.1 Docker Containers Running

![Docker Containers](screenshots/01-containers-running.png)

### 10.2 User Service Response

![User Service](screenshots/02-user-service.png)

### 10.3 Product Service Response

![Product Service](screenshots/03-product-service.png)

### 10.4 Order Service Response

![Order Service](screenshots/04-order-service.png)

### 10.5 Gateway Users Response

![Gateway Users](screenshots/05-gateway-users.png)

### 10.6 Gateway Products Response

![Gateway Products](screenshots/06-gateway-products.png)

### 10.7 Gateway Orders Response

![Gateway Orders](screenshots/07-gateway-orders.png)

Note: Add actual screenshots captured from the running Docker application using the filenames shown above.

## 11. Troubleshooting

### Port Already in Use

If a port is already occupied, stop the application using that port or change the host port mapping in docker-compose.yml.

### Gateway Returns 502 Error

Check container status:

```bash
docker compose ps
```

Check service logs:

```bash
docker compose logs user-service product-service order-service gateway-service
```

Ensure that Gateway environment variables use Docker Compose service names instead of localhost.

### Rebuild Containers

```bash
docker compose down
docker compose up --build -d
```

## 12. Stop the Application

```bash
docker compose down
```

## 13. Conclusion

This project demonstrates how to develop and deploy a microservices-based application using Node.js, Express.js, Docker and Docker Compose.

The four independent services communicate through a private Docker bridge network. The API Gateway provides a centralized entry point for accessing the User, Product and Order services.

This implementation demonstrates containerization, service isolation, REST API communication and microservices architecture.
