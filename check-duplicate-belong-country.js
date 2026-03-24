#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");

const inputFile = process.argv[2] || "roles_demo.xlsx";
const absolutePath = path.resolve(process.cwd(), inputFile);

if (!fs.existsSync(absolutePath)) {
  console.error(`File not found: ${absolutePath}`);
  console.error("Usage: node check-duplicate-belong-country.js [excel-file-path]");
  process.exit(1);
}

const workbook = XLSX.readFile(absolutePath);
if (!workbook.SheetNames.length) {
  console.error("No worksheet found in this workbook.");
  process.exit(1);
}

const sheetName = workbook.SheetNames[0];
const worksheet = workbook.Sheets[sheetName];
const rows = XLSX.utils.sheet_to_json(worksheet, { defval: "" });

if (!rows.length) {
  console.log("No data rows found.");
  process.exit(0);
}

const headers = Object.keys(rows[0]);

function resolveColumn(candidates) {
  const lowered = headers.map((name) => name.trim().toLowerCase());
  for (const candidate of candidates) {
    const idx = lowered.indexOf(candidate.toLowerCase());
    if (idx >= 0) {
      return headers[idx];
    }
  }
  return null;
}

const userColumn = resolveColumn(["user", "username", "userName", "email", "userId", "user_id"]);
const countryColumn = resolveColumn(["belongCountry", "belong_country", "country"]);

if (!userColumn || !countryColumn) {
  console.error("Required columns were not found.");
  console.error(`Detected columns: ${headers.join(", ")}`);
  console.error("Need user-like column (user/username/email/userId) and belongCountry column.");
  process.exit(1);
}

const userCountries = new Map();

for (const row of rows) {
  const user = String(row[userColumn]).trim();
  const country = String(row[countryColumn]).trim();

  if (!user || !country) {
    continue;
  }

  if (!userCountries.has(user)) {
    userCountries.set(user, new Set());
  }
  userCountries.get(user).add(country);
}

const duplicates = [];
for (const [user, countries] of userCountries.entries()) {
  if (countries.size > 1) {
    duplicates.push({ user, countries: Array.from(countries).sort() });
  }
}

if (!duplicates.length) {
  console.log("No user has multiple belongCountry values.");
  process.exit(0);
}

console.log("Users with multiple belongCountry values:");
for (const item of duplicates.sort((a, b) => a.user.localeCompare(b.user))) {
  console.log(`- ${item.user}: ${item.countries.join(", ")}`);
}
