"use client";

import { useState } from "react";

const existingCustomFields = [
  "account_manager",
  "supplier_region",
  "import_category",
  "payment_terms",
];

const extraColumns = [
  {
    id: "import_program",
    name: "import_program",
    columnLabel: "Column 9",
    sampleData: "InfraRefresh \u2022 DevTools \u2022 WorkplaceDevices",
    rowCount: 3,
  },
  {
    id: "import_cost_center",
    name: "import_cost_center",
    columnLabel: "Column 10",
    sampleData: "CC-1201 \u2022 CC-4310 \u2022 CC-2255",
    rowCount: 3,
  },
  {
    id: "import_billing_model",
    name: "import_billing_model",
    columnLabel: "Column 11",
    sampleData: "Fixed Fee \u2022 Time & Materials \u2022 Hybrid",
    rowCount: 3,
  },
  {
    id: "import_service_tier",
    name: "import_service_tier",
    columnLabel: "Column 12",
    sampleData: "Gold \u2022 Silver \u2022 Bronze",
    rowCount: 3,
  },
];

export default function HomePage() {
  const [selectedColumns, setSelectedColumns] = useState([]);

  const toggleColumn = (columnId) => {
    setSelectedColumns((current) =>
      current.includes(columnId)
        ? current.filter((id) => id !== columnId)
        : [...current, columnId],
    );
  };

  return (
    <main className="page">
      <div className="content">
        <header className="page-header">
          <h1>Choose Extra Data to Import</h1>
          <p>
            We found columns that don&apos;t match standard fields. Choose which
            extra data to import:
          </p>
        </header>

        <section className="info-panel">
          <h2>Custom fields used (team)</h2>
          <p>You can select up to 5 custom fields per import.</p>
          <p>You can create 1 more custom field in this import.</p>
        </section>

        <section className="info-panel">
          <h2>Existing custom fields</h2>
          <p>
            If you need to create new custom fields but have no slots remaining,
            delete unused fields here.
          </p>
          <div className="chip-list">
            {existingCustomFields.map((field) => (
              <span key={field} className="chip">
                {field}
              </span>
            ))}
          </div>
        </section>

        <p className="selection-summary">
          {selectedColumns.length} of {extraColumns.length} columns selected
        </p>

        <section className="column-list">
          {extraColumns.map((column) => (
            <label key={column.id} className="column-card">
              <input
                type="checkbox"
                checked={selectedColumns.includes(column.id)}
                onChange={() => toggleColumn(column.id)}
                className="column-checkbox"
                aria-label={`Select ${column.name}`}
              />

              <div className="column-details">
                <div className="column-title-row">
                  <h3>{column.name}</h3>
                  <span className="column-tag">{column.columnLabel}</span>
                </div>
                <p className="sample-line">Sample data: {column.sampleData}</p>
                <p className="row-count">{column.rowCount} rows of data</p>
              </div>
            </label>
          ))}
        </section>
      </div>
    </main>
  );
}
