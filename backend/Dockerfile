FROM golang:1.24-alpine

WORKDIR /app

# Copy go.mod and go.sum, then download dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy the rest of the application files
COPY . .

ARG MODE=production
ENV MODE=$MODE

# Build the Go application
RUN go build -o backend .

# Expose the port for the backend
EXPOSE 3456

# Start the backend application
CMD ["./backend"]