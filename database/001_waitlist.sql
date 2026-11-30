BEGIN;

CREATE TABLE IF NOT EXISTS waitlist_registrations (
  email text PRIMARY KEY CHECK (length(email) BETWEEN 3 AND 254 AND email = lower(btrim(email))),
  role text CHECK (length(role) <= 100),
  company text CHECK (length(company) <= 100),
  module text CHECK (module IN ('webhooks', 'jobs', 'queues', 'notifications', 'api-testing', 'backups')),
  consent_version text NOT NULL,
  consented_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS waitlist_rate_limits (
  client_key text NOT NULL CHECK (length(client_key) = 64),
  window_start timestamptz NOT NULL,
  attempts integer NOT NULL CHECK (attempts BETWEEN 1 AND 5),
  PRIMARY KEY (client_key, window_start)
);
CREATE INDEX IF NOT EXISTS waitlist_rate_limits_by_window ON waitlist_rate_limits (window_start);

COMMIT;
