
# Stage 1: Build the application
FROM maven:3.9-eclipse-temurin-21 AS build

WORKDIR /app

COPY pom.xml .
COPY src ./src

# Builds the Spring Boot JAR
RUN mvn clean package -DskipTests

# Stage 2: Run the application
FROM eclipse-temurin:21-jre

WORKDIR /app

# Copies the JAR from the first stage -> Copy my project into the image
COPY --from=build /app/target/*.jar app.jar

# Documents the application port
EXPOSE 4041

# Starts the Spring Boot application
CMD ["java", "-jar", "app.jar"]
