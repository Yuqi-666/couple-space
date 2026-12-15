# syntax=docker/dockerfile:1

FROM alpine:3.21

ARG PB_VERSION=0.40.6
ARG TARGETARCH

RUN apk add --no-cache ca-certificates unzip wget tzdata \
  && PB_ARCH="${TARGETARCH:-amd64}" \
  && wget -qO /tmp/pocketbase.zip "https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_${PB_ARCH}.zip" \
  && unzip -q /tmp/pocketbase.zip pocketbase -d /usr/local/bin/ \
  && chmod +x /usr/local/bin/pocketbase \
  && rm -f /tmp/pocketbase.zip \
  && mkdir -p /pb/pb_data /pb/pb_migrations /pb/pb_hooks /pb/logs

COPY pocketbase/pb_migrations /pb/pb_migrations
COPY pocketbase/pb_hooks /pb/pb_hooks

WORKDIR /pb

EXPOSE 8090

HEALTHCHECK --interval=15s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8090/api/health >/dev/null 2>&1 || exit 1

CMD ["/usr/local/bin/pocketbase", "serve", "--http=0.0.0.0:8090", "--dir=/pb/pb_data", "--migrationsDir=/pb/pb_migrations", "--hooksDir=/pb/pb_hooks"]
