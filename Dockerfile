FROM node:18

# Set working directory
WORKDIR /app

# Copy package files first (for caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of project
COPY . .

# Expose port (change if your app uses another port)
EXPOSE 3000

# Start server
CMD ["node", "server.js"]
