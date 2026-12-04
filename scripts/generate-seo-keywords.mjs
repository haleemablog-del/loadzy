    import fs from "fs";
import path from "path";
import XLSX from "xlsx";

const ROOT = process.cwd();

const inputFile = path.join(ROOT, "data", "seo-master.xlsx");
const outputFile = path.join(ROOT, "data", "seo-keywords.json");

if (!fs.existsSync(inputFile)) {
  console.error(`❌ Excel file not found: ${inputFile}`);
  process.exit(1);
}

console.log("📖 Reading SEO master Excel...");

const workbook = XLSX.readFile(inputFile, {
  cellDates: false,
});

const sheetName = "SEO Master 63503";

if (!workbook.Sheets[sheetName]) {
  console.error(`❌ Sheet "${sheetName}" not found.`);
  console.error("Available sheets:", workbook.SheetNames);
  process.exit(1);
}

const worksheet = workbook.Sheets[sheetName];

const rows = XLSX.utils.sheet_to_json(worksheet, {
  defval: "",
  raw: false,
});

console.log(`✅ Found ${rows.length} keyword rows.`);

const keywords = rows.map((row, index) => ({
  id: index + 1,

  category: String(row["Category"] || "").trim(),
  subcategory: String(row["Subcategory"] || "").trim(),

  keyword: String(row["Keyword"] || "").trim(),
  intent: String(row["Intent"] || "").trim(),

  cluster: String(row["Cluster"] || "").trim(),
  priority: String(row["Priority"] || "").trim(),

  targetPage: String(row["Target Page"] || "").trim(),
  action: String(row["Action"] || "").trim(),

  cleanKeyword: String(row["Clean Keyword"] || "").trim(),
  finalIntent: String(row["Final Intent"] || "").trim(),

  seoCluster: String(row["SEO Cluster"] || "").trim(),
  targetPageType: String(row["Target Page Type"] || "").trim(),

  primaryKeyword: String(row["Primary Keyword"] || "").trim(),
  seoTitle: String(row["SEO Title"] || "").trim(),
  h1: String(row["H1"] || "").trim(),

  metaDescription: String(
    row["Meta Description"] || ""
  ).trim(),

  contentFocus: String(
    row["Content Focus"] || ""
  ).trim(),

  internalLinkingPlan: String(
    row["Internal Linking Plan"] || ""
  ).trim(),

  schemaRecommendation: String(
    row["Schema Recommendation"] || ""
  ).trim(),

  seoImplementationStatus: String(
    row["SEO Implementation Status"] || ""
  ).trim(),
}));

const output = {
  generatedAt: new Date().toISOString(),
  totalKeywords: keywords.length,
  keywords,
};

fs.writeFileSync(
  outputFile,
  JSON.stringify(output),
  "utf8"
);

console.log("");
console.log("========================================");
console.log("SEO KEYWORD DATA GENERATED");
console.log("========================================");
console.log(`Keywords: ${keywords.length}`);
console.log(`Output:   ${outputFile}`);
console.log("========================================");