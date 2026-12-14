# ETAPA 1: Compilación
FROM maven:3.9-eclipse-temurin-21 AS build




WORKDIR /app


COPY pom.xml .
COPY src ./src


RUN mvn clean package -DskipTests




# ETAPA 2: Ejecución
FROM eclipse-temurin:21-jre


WORKDIR /app


COPY --from=build /app/target/*.jar backend.jar
COPY uploads ./uploads


EXPOSE 8080


ENV JAVA_OPTS=""


ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar backend.jar"]
