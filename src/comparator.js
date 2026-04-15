function compareData(edc, vendor) {
  const discrepancies = [];

  const vendorMap = new Map();
  vendor.forEach(row => {
    const key = `${row.SubjectID}_${row.Visit}_${row.LabTest}`;
    vendorMap.set(key, row);
  });

  edc.forEach(row => {
    const key = `${row.SubjectID}_${row.Visit}_${row.LabTest}`;
    const vendorRow = vendorMap.get(key);

    if (!vendorRow) {
      discrepancies.push({
        type: "Missing in Vendor",
        ...row
      });
    } else if (row.Value !== vendorRow.Value) {
      discrepancies.push({
        type: "Value Mismatch",
        SubjectID: row.SubjectID,
        Visit: row.Visit,
        LabTest: row.LabTest,
        EDC_Value: row.Value,
        Vendor_Value: vendorRow.Value
      });
    }
  });

  return discrepancies;
}

module.exports = { compareData };
