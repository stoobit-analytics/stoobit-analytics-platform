FROM golang:1.23-alpine

WORKDIR /app

# Copy go.mod and go.sum, then download dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy the rest of the application files
COPY . .

# Build the Go application
ENV CGO_ENABLED=0
RUN go clean -cache -modcache && go build -o backend .

# Expose the port for the backend
EXPOSE 3456

# Start the backend application
CMD ["./backend"]