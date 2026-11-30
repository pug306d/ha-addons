// libsignal (the encryption library Baileys uses) writes whole session
// records to the console - including private key material - every time a
// session is opened, closed or replaced. Drop those lines before anything
// else loads; every other console message passes through unchanged.
const NOISY = [
  "Closing session",
  "Opening session",
  "Removing old closed session",
  "Session already closed",
  "Session already open",
  "Closing open session in favor of incoming prekey bundle",
  "Closing stale open session",
  "Migrating session to",
  "Decrypted message with closed session",
];

const isNoisy = (args) =>
  typeof args[0] === "string" && NOISY.some((p) => args[0].startsWith(p));

for (const level of ["log", "info", "warn", "debug", "error"]) {
  const original = console[level].bind(console);
  console[level] = (...args) => {
    if (!isNoisy(args)) original(...args);
  };
}

module.exports = { isNoisy };
