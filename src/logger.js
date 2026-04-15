const fs = require('fs');

function logAudit(message) {
  const timestamp = new Date().toISOString();
  fs.appendFileSync('output/audit_log.txt', `[${timestamp}] ${message}\n`);
}

module.exports = { logAudit };
