const { readCSV } = require('./utils');
const { compareData } = require('./comparator');
const { logAudit } = require('./logger');
const fs = require('fs');

async function runReconciliation() {
  logAudit("Reconciliation started");

  const edc = await readCSV('data/edc_data.csv');
  const vendor = await readCSV('data/vendor_data.csv');

  logAudit(`EDC records: ${edc.length}`);
  logAudit(`Vendor records: ${vendor.length}`);

  const discrepancies = compareData(edc, vendor);

  logAudit(`Discrepancies found: ${discrepancies.length}`);

  const output = discrepancies.map(d => Object.values(d).join(",")).join("\n");

  fs.writeFileSync('output/discrepancies.csv', output);

  logAudit("Reconciliation completed");
}

runReconciliation();
