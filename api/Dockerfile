FROM eclipse-temurin:21-jdk-alpine
WORKDIR /app
COPY app.jar app.jar
EXPOSE 8080
EXPOSE 587
ENTRYPOINT ["java", "-jar", "app.jar"]