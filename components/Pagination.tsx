"use client"; 
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
  searchParams?: { [key: string]: string };
  usePathSegment?: boolean;
  totalItems?: number;
  itemsPerPage?: number;
  itemName?: string;
}


function generatePagination(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }


  if (current <= 3) {
    return [1, 2, 3, 4, 5, "ellipsis", total];
  }

  if (current >= total - 2) {
    return [1, "ellipsis", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [
    1,
    "ellipsis",
    current - 1,
    current,
    current + 1,
    "ellipsis",
    total,
  ];
}

function buildHref(
  pageNum: number,
  baseUrl: string,
  searchParams?: { [key: string]: string },
  usePathSegment?: boolean
): string {
  if (usePathSegment) {
    return `${baseUrl}/${pageNum}`;
  }

  const params = new URLSearchParams();
  if (searchParams) {
    Object.entries(searchParams).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
  }
  params.set("page", pageNum.toString());

  const queryString = params.toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

export function Pagination({
  currentPage,
  totalPages,
  baseUrl,
  searchParams,
  usePathSegment = false,
  totalItems,
  itemsPerPage,
  itemName = "item",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const paginationItems = generatePagination(currentPage, totalPages);
  const startItem = totalItems && itemsPerPage ? (currentPage - 1) * itemsPerPage + 1 : null;
  const endItem = totalItems && itemsPerPage ? Math.min(currentPage * itemsPerPage, totalItems) : null;

  return (
    <div className="pagination-wrapper mt-10 space-y-4">
      {startItem && endItem && totalItems && (
        <p className="text-center text-sm text-gray-600 dark:text-gray-400">
          Menampilkan <strong className="text-gray-900 dark:text-gray-100">{startItem}-{endItem}</strong> dari{" "}
          <strong className="text-gray-900 dark:text-gray-100">{totalItems}</strong> {itemName}
        </p>
      )}


      <nav
        className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3 rounded-lg shadow-sm"
        aria-label="Pagination"
      >
 
        {currentPage > 1 ? (
          <Link
            href={buildHref(currentPage - 1, baseUrl, searchParams, usePathSegment)}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft size={16}/>
            <span className="hidden sm:inline">Sebelumnya</span>
          </Link>
        ) : (
          <span className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-400 dark:text-gray-600 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-md cursor-not-allowed">
            <ChevronLeft size={16}/>
            <span className="hidden sm:inline">Sebelumnya</span>
          </span>
        )}

 
        <div className="flex items-center gap-1 flex-wrap justify-center">
          {paginationItems.map((item, idx) => {
            if (item === "ellipsis") {
              return (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-2 py-2 text-sm text-gray-500 dark:text-gray-400 select-none"
                  aria-hidden="true"
                >
                  …
                </span>
              );
            }

            const isActive = item === currentPage;
            return (
              <Link
                key={item}
                href={buildHref(item, baseUrl, searchParams, usePathSegment)}
                className={`min-w-[36px] h-9 flex items-center justify-center px-2 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-blue-50 dark:hover:bg-gray-700 hover:border-blue-300 dark:hover:border-blue-600"
                }`}
                aria-label={`Halaman ${item}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item}
              </Link>
            );
          })}
        </div>


        {currentPage < totalPages ? (
          <Link
            href={buildHref(currentPage + 1, baseUrl, searchParams, usePathSegment)}
            className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            aria-label="Halaman berikutnya"
          >
            <span className="hidden sm:inline">Berikutnya</span>
            <ChevronRight size={16}/>
          </Link>
        ) : (
          <span className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-400 dark:text-gray-600 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-800 rounded-md cursor-not-allowed">
            <span className="hidden sm:inline">Berikutnya</span>
            <ChevronRight size={16}/>
          </span>
        )}
      </nav>

 
      {totalPages > 10 && (
        <JumpToPage
          totalPages={totalPages}
          baseUrl={baseUrl}
          searchParams={searchParams}
          usePathSegment={usePathSegment}
        />
      )}
    </div>
  );
}


function JumpToPage({
  totalPages,
  baseUrl,
  searchParams,
  usePathSegment,
}: {
  totalPages: number;
  baseUrl: string;
  searchParams?: { [key: string]: string };
  usePathSegment?: boolean;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const page = parseInt(formData.get("page") as string, 10);
        if (page >= 1 && page <= totalPages) {
          window.location.href = buildHref(page, baseUrl, searchParams, usePathSegment);
        }
      }}
      className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-400"
    >
      <span>Ke halaman:</span>
      <input
        type="number"
        name="page"
        min={1}
        max={totalPages}
        required
        className="w-16 px-2 py-1 text-center border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <span>dari {totalPages}</span>
      <button
        type="submit"
        className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
      >
        Pergi
      </button>
    </form>
  );
}