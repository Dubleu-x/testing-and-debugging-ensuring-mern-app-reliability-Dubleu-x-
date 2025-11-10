# MERN Bug Tracker

A full-stack bug tracking application built with the MERN stack (MongoDB, Express.js, React, Node.js) with comprehensive testing and debugging implementations.

## 🚀 Features

- **Bug Management**: Create, read, update, and delete bugs
- **Status Tracking**: Track bug status (open, in-progress, resolved, closed)
- **Priority Levels**: Set priority (low, medium, high, critical)
- **Steps to Reproduce**: Detailed bug reproduction steps
- **Filtering**: Filter bugs by status and priority
- **Responsive Design**: Mobile-friendly interface
- **Error Handling**: Comprehensive error boundaries and handling
- **Testing**: Unit, integration, and component tests
- **Debugging**: Built-in debugging tools and error tracking

## 🛠 Tech Stack

### Backend
- **Node.js & Express.js** - Server framework
- **MongoDB with Mongoose** - Database and ODM
- **Jest & Supertest** - Testing framework
- **CORS & dotenv** - Security and environment configuration

### Frontend
- **React with TypeScript** - Frontend framework
- **Axios** - HTTP client for API calls
- **React Testing Library & Jest** - Testing utilities
- **Error Boundaries** - Graceful error handling
- **TanStack React Query** - Data fetching and caching

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd mern-bug-tracker
```

### 2. Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

Edit the `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/bug-tracker
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key-for-development-only
```

### 3. Frontend Setup
```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
```

Edit the `.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=Bug Tracker
GENERATE_SOURCEMAP=false
```

## 🎯 Running the Application

### Development Mode

#### Start Backend Server (Terminal 1):
```bash
cd backend
npm run dev
```
Server runs on: `http://localhost:5000`

#### Start Frontend Server (Terminal 2):
```bash
cd frontend
npm start
```
Application runs on: `http://localhost:3000`

### Production Build
```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm run build
npx serve -s build
```

## 🧪 Testing

### Backend Testing
```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Frontend Testing
```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### API Testing with Postman
1. Import the Postman collection from `/docs/postman-collection.json`
2. Set environment variables:
   - `baseUrl`: `http://localhost:5000/api`
3. Run the collection to test all API endpoints

## 🐛 Debugging

### Backend Debugging
```bash
cd backend

# Debug with Node inspector
node --inspect server.js

# Check for linting issues
npx eslint .

# Check for unhandled promise rejections
npm run dev
```

### Frontend Debugging
```bash
cd frontend

# Check for TypeScript errors
npx tsc --noEmit

# Check for linting issues
npx eslint .

# Build for production to catch errors
npm run build
```

### Browser DevTools
- **Console Tab**: Check for JavaScript errors
- **Network Tab**: Monitor API calls
- **React DevTools**: Inspect component state and props

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### GET `/health`
- **Description**: Health check endpoint
- **Response**: 
```json
{ "message": "Server is running!" }
```

#### GET `/bugs`
- **Description**: Get all bugs with optional filtering
- **Query Parameters**:
  - `status` (optional): Filter by status
  - `priority` (optional): Filter by priority
  - `page` (optional): Pagination page number
  - `limit` (optional): Items per page
- **Response**:
```json
{
  "bugs": [...],
  "totalPages": 1,
  "currentPage": 1,
  "total": 5
}
```

#### POST `/bugs`
- **Description**: Create a new bug
- **Body**:
```json
{
  "title": "Bug title",
  "description": "Bug description",
  "priority": "medium",
  "stepsToReproduce": ["Step 1", "Step 2"],
  "expectedBehavior": "Expected behavior",
  "actualBehavior": "Actual behavior",
  "reporter": "Reporter name",
  "assignee": "Assignee name",
  "dueDate": "2024-12-31"
}
```

#### GET `/bugs/:id`
- **Description**: Get a specific bug by ID

#### PUT `/bugs/:id`
- **Description**: Update a bug by ID

#### DELETE `/bugs/:id`
- **Description**: Delete a bug by ID

## 🗂 Project Structure

```
mern-bug-tracker/
├── backend/
│   ├── models/
│   │   └── Bug.js
│   ├── routes/
│   │   └── bugs.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── tests/
│   │   ├── unit/
│   │   │   └── bugValidation.test.js
│   │   └── integration/
│   │       └── bugs.test.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BugForm.tsx
│   │   │   ├── BugList.tsx
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── __tests__/
│   │   │       ├── BugForm.test.tsx
│   │   │       └── BugList.test.tsx
│   │   ├── services/
│   │   │   └── bugService.ts
│   │   ├── hooks/
│   │   │   └── useDebug.ts
│   │   ├── types.ts
│   │   └── App.tsx
│   └── public/
└── README.md
```

## 🔧 Configuration

### MongoDB Setup

#### Local MongoDB:
1. Install MongoDB locally
2. Start MongoDB service:
```bash
sudo systemctl start mongod
```

#### MongoDB Atlas (Cloud):
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a cluster and get connection string
3. Update `MONGODB_URI` in backend `.env` file

### Environment Variables

#### Backend (.env):
```env
MONGODB_URI=mongodb://localhost:27017/bug-tracker
PORT=5000
NODE_ENV=development
JWT_SECRET=your-super-secret-jwt-key
```

#### Frontend (.env):
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=Bug Tracker
GENERATE_SOURCEMAP=false
```

## 🐛 Common Issues & Solutions

### Port Already in Use
```bash
# Find and kill processes using ports
sudo lsof -ti:3000 | xargs kill -9
sudo lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Issues
```bash
# Start MongoDB service (Ubuntu)
sudo systemctl start mongod

# Check MongoDB status
sudo systemctl status mongod
```

### CORS Errors
- Ensure backend CORS is configured correctly
- Verify frontend `.env` has correct `REACT_APP_API_URL`

### Dependency Conflicts
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules
rm package-lock.json
npm install
```

## 📊 Testing Coverage

### Backend Coverage Goals:
- Model validation: 100%
- API routes: 90%+
- Error handling: 100%

### Frontend Coverage Goals:
- Component rendering: 100%
- User interactions: 90%+
- Form validation: 100%

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a pull request

### Development Guidelines:
- Write tests for new features
- Follow existing code style
- Update documentation
- Use meaningful commit messages

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- PLP Academy for the project requirements
- MERN stack community for best practices
- Testing libraries (Jest, React Testing Library) for robust testing capabilities

## 📞 Support

If you encounter any issues or have questions:


. Review the API documentation
. Create an issue in the GitHub repository

---

**Happy Bug Tracking! 🐛✅**