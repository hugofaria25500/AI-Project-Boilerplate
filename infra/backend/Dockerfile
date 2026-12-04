# syntax=docker/dockerfile:1
# Backend image. Build context: backend/  (see compose.yml)
# Stage 1 builds the jar with the JDK; stage 2 runs it on a small JRE as a non-root user.

# ---- Build ----
FROM eclipse-temurin:25-jdk AS build
WORKDIR /workspace

# Dependency manifests first, so the dependency layer is reused when only code changes.
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
COPY config/ config/
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B -q dependency:go-offline

COPY src/ src/
# Tests run in CI (`./mvnw verify`), not in the image build.
RUN --mount=type=cache,target=/root/.m2 ./mvnw -B -q package -DskipTests \
    && java -Djarmode=tools -jar target/app-*.jar extract --layers --launcher --destination extracted

# ---- Runtime ----
# Alpine JRE instead of distroless: it has `wget`, so Docker health checks work (see ADR 0004).
FROM eclipse-temurin:25-jre-alpine
# Install OS security fixes released after the base image was built (Trivy scans the result in CI).
RUN apk upgrade --no-cache && addgroup -S app && adduser -S -G app app
WORKDIR /app

# Spring Boot layers, least to most frequently changed (better layer caching on deploys).
COPY --from=build /workspace/extracted/dependencies/ ./
COPY --from=build /workspace/extracted/spring-boot-loader/ ./
COPY --from=build /workspace/extracted/snapshot-dependencies/ ./
COPY --from=build /workspace/extracted/application/ ./

USER app
EXPOSE 8080
# Size the heap from the container memory limit.
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=75 -XX:+ExitOnOutOfMemoryError"
ENTRYPOINT ["java", "org.springframework.boot.loader.launch.JarLauncher"]
