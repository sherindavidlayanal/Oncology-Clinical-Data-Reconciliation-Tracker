# Clinical Data Reconciliation Framework (Oncology Trials)

## Overview

This project is a lightweight clinical data reconciliation framework designed to simulate real-world Clinical Data Management (CDM) workflows used in oncology clinical trials.

It automates comparison between Electronic Data Capture (EDC) datasets and external Vendor datasets (e.g., central lab data).

The system identifies discrepancies at subject-level and generates structured outputs for data quality review and audit traceability.

---

## Objective

To ensure data integrity and consistency across multiple clinical data sources by:
- Detecting missing records
- Identifying value mismatches
- Generating audit-ready logs for traceability
- Supporting clinical data cleaning workflows

---

## Project Structure

oncology-reconciliation-tracker/
│
├── data/
│   ├── edc_data.csv
│   ├── vendor_data.csv
│
├── src/
│   ├── reconcile.js
│   ├── comparator.js
│   ├── logger.js
│   ├── utils.js
│
├── output/
│   ├── discrepancies.csv
│   ├── audit_log.txt
│
├── package.json
├── .gitignore
└── README.md

---

## Tech Stack

- Node.js
- JavaScript (ES6)
- CSV processing
- File system logging

---

## Features

- EDC vs Vendor dataset reconciliation
- Detection of:
  - Missing records
  - Value mismatches
- Audit trail generation
- Modular architecture

---

## How to Run

1. Install dependencies:
   npm install

2. Run the project:
   npm start

---

## Output

- output/discrepancies.csv → mismatch report
- output/audit_log.txt → execution log

---

## Clinical Relevance

This project reflects real-world Clinical Data Management workflows used in oncology trials within CRO environments.

It is aligned with processes used for:
- Data validation
- Vendor reconciliation
- Data quality assurance

---

## Future Improvements

- Database integration
- Web dashboard
- Real-time validation rules
- Multi-study support

---

## Author

Clinical Data Reconciliation Project
