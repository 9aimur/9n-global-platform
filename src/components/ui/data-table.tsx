"use client";

import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable, type ColumnDef, type SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";
import { Input } from "./field";
import { EmptyState } from "./states";

/** Search, sorting and pages for lists already loaded. Large admin lists will page in the database (Phase 07). */
export function DataTable<T>({ label, columns, data, pageSize = 10, emptyTitle, emptyText }: {
  label: string;
  // TanStack column values differ per column, so its own API uses `any` here.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<T, any>[];
  data: T[];
  pageSize?: number;
  emptyTitle: string;
  emptyText: string;
}) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table 8 is not memo-safe; this component is left uncompiled.
  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });

  if (data.length === 0) return <EmptyState title={emptyTitle} text={emptyText} />;
  const rows = table.getRowModel().rows;
  const pages = table.getPageCount();

  return (
    <div>
      <div className="relative mb-4 max-w-xs">
        <Search className="absolute top-3.5 left-3.5 size-5 text-note" aria-hidden />
        <Input type="search" aria-label={`Search ${label}`} placeholder="Search" className="pl-11" value={globalFilter} onChange={(e) => setGlobalFilter(e.target.value)} />
      </div>
      <div className="overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
        <table className="w-full min-w-[560px] text-left text-[15px]">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id} className="border-b-2 border-brand">
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted();
                  const content = flexRender(header.column.columnDef.header, header.getContext());
                  const Icon = sorted === "asc" ? ArrowUp : sorted === "desc" ? ArrowDown : ChevronsUpDown;
                  return (
                    <th key={header.id} scope="col" aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined} className="px-3 py-2.5 text-sm font-semibold text-heading">
                      {header.column.getCanSort() ? (
                        <button type="button" onClick={header.column.getToggleSortingHandler()} className="inline-flex items-center gap-1.5">
                          {content}<Icon className="size-4 text-note" aria-hidden />
                        </button>
                      ) : content}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-line last:border-0">
                {row.getVisibleCells().map((cell) => <td key={cell.id} className="px-3 py-3.5 first:font-semibold first:text-heading">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <EmptyState title="No match" text="Try a different word, or clear the search." />}
      </div>
      {pages > 1 && (
        <nav aria-label={`${label} pages`} className="mt-4 flex items-center justify-between gap-3">
          <Button variant="outline" size="sm" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>Previous</Button>
          <span className="text-sm">Page {table.getState().pagination.pageIndex + 1} of {pages}</span>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>Next</Button>
        </nav>
      )}
    </div>
  );
}
