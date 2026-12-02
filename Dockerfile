# Use a lightweight Node image
FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy source code and compile TypeScript to JavaScript
COPY . .
RUN npm run build

# Expose port and start the compiled JS app
EXPOSE 5000
CMD ["npm", "start"]
