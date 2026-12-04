import fs from "fs";
import path from "path";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO Keyword Database | LOADZY",
  description: "Private LOADZY SEO keyword database.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export const runtime = "nodejs";

type SeoKeyword = {
  id: number;
  category: string;
  subcategory: string;
  keyword: string;
  intent: string;
  cluster: string;
  priority: string;
  targetPage: string;
  action: string;
  cleanKeyword: string;
  finalIntent: string;
  seoCluster: string;
  targetPageType: string;
  primaryKeyword: string;
  seoTitle: string;
  h1: string;
  metaDescription: string;
  contentFocus: string;
  internalLinkingPlan: string;
  schemaRecommendation: string;
  seoImplementationStatus: string;
};

type SeoDatabase = {
  generatedAt: string;
  totalKeywords: number;
  keywords: SeoKeyword[];
};

function loadSeoDatabase(): SeoDatabase {
  const filePath = path.join(
    process.cwd(),
    "data",
    "seo-keywords.json"
  );

  if (!fs.existsSync(filePath)) {
    throw new Error(`SEO keyword database not found: ${filePath}`);
  }

  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function getPriorityClass(priority: string) {
  switch (priority.toUpperCase()) {
    case "HIGH":
      return "bg-red-100 text-red-700";
    case "MEDIUM":
      return "bg-yellow-100 text-yellow-700";
    case "LOW":
      return "bg-gray-100 text-gray-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function getActionClass(action: string) {
  switch (action.toUpperCase()) {
    case "KEEP":
      return "bg-green-100 text-green-700";
    case "IMPROVE":
      return "bg-blue-100 text-blue-700";
    case "MERGE":
      return "bg-purple-100 text-purple-700";
    case "NEW":
      return "bg-orange-100 text-orange-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

function getStatusClass(status: string) {
  switch (status.toUpperCase()) {
    case "IMPLEMENTED":
      return "bg-green-100 text-green-700";
    case "PLANNED":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

export default async function SeoKeywordsPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string;
    category?: string;
    intent?: string;
    priority?: string;
    action?: string;
    page?: string;
  }>;
}) {
  const params = await searchParams;

  const db = loadSeoDatabase();

  const q = String(params.q || "").trim().toLowerCase();
  const category = String(params.category || "").trim();
  const intent = String(params.intent || "").trim();
  const priority = String(params.priority || "").trim();
  const action = String(params.action || "").trim();

  let page = Number(params.page || 1);

  if (!Number.isFinite(page) || page < 1) {
    page = 1;
  }

  const pageSize = 50;

  const categories = Array.from(
    new Set(
      db.keywords
        .map((item) => item.category)
        .filter(Boolean)
    )
  ).sort();

  const intents = Array.from(
    new Set(
      db.keywords
        .map((item) => item.finalIntent || item.intent)
        .filter(Boolean)
    )
  ).sort();

  const priorities = Array.from(
    new Set(
      db.keywords
        .map((item) => item.priority)
        .filter(Boolean)
    )
  ).sort();

  const actions = Array.from(
    new Set(
      db.keywords
        .map((item) => item.action)
        .filter(Boolean)
    )
  ).sort();

  const filtered = db.keywords.filter((item) => {
    const matchesSearch =
      !q ||
      item.keyword.toLowerCase().includes(q) ||
      item.cleanKeyword.toLowerCase().includes(q) ||
      item.cluster.toLowerCase().includes(q) ||
      item.seoCluster.toLowerCase().includes(q) ||
      item.primaryKeyword.toLowerCase().includes(q) ||
      item.targetPage.toLowerCase().includes(q) ||
      item.seoTitle.toLowerCase().includes(q);

    const matchesCategory =
      !category || item.category === category;

    const matchesIntent =
      !intent ||
      (item.finalIntent || item.intent) === intent;

    const matchesPriority =
      !priority || item.priority === priority;

    const matchesAction =
      !action || item.action === action;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesIntent &&
      matchesPriority &&
      matchesAction
    );
  });

  const totalFiltered = filtered.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalFiltered / pageSize)
  );

  if (page > totalPages) {
    page = totalPages;
  }

  const startIndex = (page - 1) * pageSize;

  const visibleRows = filtered.slice(
    startIndex,
    startIndex + pageSize
  );

  const createPageUrl = (nextPage: number) => {
    const search = new URLSearchParams();

    if (params.q) search.set("q", params.q);
    if (params.category) search.set("category", params.category);
    if (params.intent) search.set("intent", params.intent);
    if (params.priority) search.set("priority", params.priority);
    if (params.action) search.set("action", params.action);

    search.set("page", String(nextPage));

    return `/admin/seo-keywords?${search.toString()}`;
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-6">
      <div className="mx-auto max-w-[1800px]">

        {/* HEADER */}
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <div className="mb-2 inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
                PRIVATE SEO DATABASE
              </div>

              <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                LOADZY SEO Keyword Database
              </h1>

              <p className="mt-2 text-sm text-slate-600">
                Master keyword database for SEO planning, page mapping
                and implementation.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-100 px-4 py-3">
                <div className="text-xs text-slate-500">
                  Total Keywords
                </div>
                <div className="text-xl font-bold text-slate-900">
                  {db.totalKeywords.toLocaleString()}
                </div>
              </div>

              <div className="rounded-xl bg-slate-100 px-4 py-3">
                <div className="text-xs text-slate-500">
                  Filtered
                </div>
                <div className="text-xl font-bold text-slate-900">
                  {totalFiltered.toLocaleString()}
                </div>
              </div>

              <div className="rounded-xl bg-slate-100 px-4 py-3">
                <div className="text-xs text-slate-500">
                  Page
                </div>
                <div className="text-xl font-bold text-slate-900">
                  {page} / {totalPages}
                </div>
              </div>

              <div className="rounded-xl bg-slate-100 px-4 py-3">
                <div className="text-xs text-slate-500">
                  Page Size
                </div>
                <div className="text-xl font-bold text-slate-900">
                  {pageSize}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <form
          method="GET"
          className="mb-6 rounded-2xl bg-white p-5 shadow-sm border border-slate-200"
        >
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-6">

            <input
              type="text"
              name="q"
              defaultValue={params.q || ""}
              placeholder="Search keyword, cluster, page..."
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-orange-500 lg:col-span-2"
            />

            <select
              name="category"
              defaultValue={category}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              name="intent"
              defaultValue={intent}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All Intent</option>
              {intents.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              name="priority"
              defaultValue={priority}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All Priority</option>
              {priorities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              name="action"
              defaultValue={action}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="">All Actions</option>
              {actions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Search SEO Keywords
            </button>

            <a
              href="/admin/seo-keywords"
              className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Clear Filters
            </a>
          </div>
        </form>

        {/* TABLE */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="overflow-x-auto">
            <table className="min-w-[1900px] w-full text-left text-sm">

              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Keyword</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Intent</th>
                  <th className="px-4 py-3">Cluster</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Target Page</th>
                  <th className="px-4 py-3">Primary Keyword</th>
                  <th className="px-4 py-3">SEO Title</th>
                  <th className="px-4 py-3">H1</th>
                  <th className="px-4 py-3">Meta Description</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">

                {visibleRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={13}
                      className="px-6 py-12 text-center text-slate-500"
                    >
                      No SEO keywords found.
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((item) => (
                    <tr
                      key={item.id}
                      className="align-top hover:bg-slate-50"
                    >
                      <td className="px-4 py-4 text-xs font-semibold text-slate-500">
                        {item.id}
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[260px] font-semibold text-slate-900">
                          {item.keyword}
                        </div>

                        {item.cleanKeyword &&
                          item.cleanKeyword !== item.keyword && (
                            <div className="mt-1 text-xs text-slate-500">
                              Clean: {item.cleanKeyword}
                            </div>
                          )}
                      </td>

                      <td className="px-4 py-4 text-xs text-slate-700">
                        <div>{item.category}</div>
                        {item.subcategory && (
                          <div className="mt-1 text-slate-400">
                            {item.subcategory}
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-4 text-xs">
                        <span className="rounded-full bg-blue-100 px-2 py-1 font-semibold text-blue-700">
                          {item.finalIntent || item.intent}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[220px] text-xs font-medium text-slate-800">
                          {item.cluster}
                        </div>

                        {item.seoCluster && (
                          <div className="mt-1 max-w-[220px] text-xs text-slate-400">
                            SEO: {item.seoCluster}
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-bold ${getPriorityClass(
                            item.priority
                          )}`}
                        >
                          {item.priority || "-"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-bold ${getActionClass(
                            item.action
                          )}`}
                        >
                          {item.action || "-"}
                        </span>
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[220px] break-words text-xs text-slate-700">
                          {item.targetPage || (
                            <span className="text-slate-400">
                              New page required
                            </span>
                          )}
                        </div>

                        {item.targetPageType && (
                          <div className="mt-1 text-xs text-slate-400">
                            {item.targetPageType}
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[220px] text-xs font-semibold text-orange-700">
                          {item.primaryKeyword || "-"}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[280px] text-xs text-slate-700">
                          {item.seoTitle || "-"}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[240px] text-xs font-semibold text-slate-800">
                          {item.h1 || "-"}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <div className="max-w-[350px] text-xs leading-5 text-slate-600">
                          {item.metaDescription || "-"}
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <span
                          className={`rounded-full px-2 py-1 text-xs font-bold ${getStatusClass(
                            item.seoImplementationStatus
                          )}`}
                        >
                          {item.seoImplementationStatus || "-"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}

              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 md:flex-row md:items-center md:justify-between">

            <div className="text-xs text-slate-500">
              Showing{" "}
              <strong>
                {totalFiltered === 0 ? 0 : startIndex + 1}
              </strong>{" "}
              to{" "}
              <strong>
                {Math.min(
                  startIndex + visibleRows.length,
                  totalFiltered
                )}
              </strong>{" "}
              of{" "}
              <strong>{totalFiltered.toLocaleString()}</strong>{" "}
              results
            </div>

            <div className="flex items-center gap-2">

              {page > 1 ? (
                <a
                  href={createPageUrl(page - 1)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  ← Previous
                </a>
              ) : (
                <span className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-300">
                  ← Previous
                </span>
              )}

              <span className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
                {page} / {totalPages}
              </span>

              {page < totalPages ? (
                <a
                  href={createPageUrl(page + 1)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Next →
                </a>
              ) : (
                <span className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-300">
                  Next →
                </span>
              )}

            </div>
          </div>
        </div>

        {/* FOOTER INFO */}
        <div className="mt-5 rounded-xl border border-orange-200 bg-orange-50 p-4 text-xs text-orange-800">
          <strong>Private SEO planning page:</strong>{" "}
          This database is for internal SEO planning and implementation.
          It is configured with noindex/nofollow and should not be added
          to the public sitemap or public navigation.
        </div>

      </div>
    </main>
  );
}