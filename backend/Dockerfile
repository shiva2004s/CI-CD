# Use a lightweight Node.js image
FROM node:18-alpine AS base

# Set working directory
WORKDIR /app

# Install dependencies using package files
COPY package*.json ./
RUN npm ci --omit=dev

# Copy application source
COPY . .

# Expose the port the app runs on
EXPOSE 3001

# Start the application
CMD ["npm", "start"]


