"use client";
import { useState } from "react";
import { ArrowDownUp, Search } from "lucide-react";
const rows = [
  {
    id: "ST-001",
    name: "Studio supply box",
    stock: 24,
    location: "Main warehouse",
  },
  {
    id: "ST-002",
    name: "Packing materials",
    stock: 8,
    location: "Main warehouse",
  },
  { id: "ST-003", name: "Display stand", stock: 0, location: "Field store" },
  { id: "ST-004", name: "Sample kit", stock: 16, location: "Field store" },
];
export function DataTable() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{
    key: "name" | "stock";
    ascending: boolean;
  }>({ key: "name", ascending: true });
  const filtered = rows
    .filter((row) =>
      `${row.name} ${row.id} ${row.location}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    )
    .sort(
      (a, b) =>
        (sort.key === "stock"
          ? a.stock - b.stock
          : a.name.localeCompare(b.name)) * (sort.ascending ? 1 : -1),
    );
  function toggle(key: "name" | "stock") {
    setSort({ key, ascending: sort.key === key ? !sort.ascending : true });
  }
  return (
    <div className="data-panel">
      <div className="table-toolbar">
        <h3>Inventory explorer</h3>
        <label className="search-box">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search inventory"
            placeholder="Search sample inventory"
          />
        </label>
      </div>
      <div className="table-scroll">
        <table>
          <caption className="sr-only">
            Synthetic inventory. Sort by product or available stock.
          </caption>
          <thead>
            <tr>
              <th scope="col">SKU</th>
              <th
                scope="col"
                aria-sort={
                  sort.key === "name"
                    ? sort.ascending
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button onClick={() => toggle("name")}>
                  Product <ArrowDownUp size={12} />
                </button>
              </th>
              <th scope="col">Location</th>
              <th
                scope="col"
                aria-sort={
                  sort.key === "stock"
                    ? sort.ascending
                      ? "ascending"
                      : "descending"
                    : "none"
                }
              >
                <button onClick={() => toggle("stock")}>
                  Available <ArrowDownUp size={12} />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.id}>
                <td className="mono">{row.id}</td>
                <td>{row.name}</td>
                <td>{row.location}</td>
                <td>
                  <span className={row.stock === 0 ? "amber" : ""}>
                    {row.stock === 0 ? "Out of stock" : `${row.stock} units`}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <div className="table-empty">
            <p>No matching inventory.</p>
            <button className="text-button" onClick={() => setQuery("")}>
              Clear search
            </button>
          </div>
        )}
      </div>
      <p className="table-count" role="status">
        {filtered.length} of {rows.length} sample items
      </p>
    </div>
  );
}
