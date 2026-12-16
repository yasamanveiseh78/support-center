
"use client";

import { useMemo, useState } from "react";
import { useSupportMetadata, useSupportRequests } from "@/hooks/useSupport";
import Dashboard from "@/components/template/Dashboard";
import SupportHeader from "@/components/layout/SupportHeader";
import CategoryNavigation from "@/components/layout/CategoryNavigation";
import RequestFilters from "@/components/module/RequestFilters";
import RequestTabs from "@/components/module/RequestTabs";
import RequestTable from "@/components/module/RequestTable";
import Pagination from "@/components/module/Pagination";
import RequestLoading from "@/components/module/RequestLoading";
import RequestEmptyState from "@/components/module/RequestEmptyState";
import RequestErrorState from "@/components/module/RequestErrorState";

type StatusFilter =
  | "all"
  | "unread"
  | "open"
  | "in_process"
  | "need_reply"
  | "closed";

interface AppliedFilters {
  category: string;
  status: string;
  fromDate: string;
  toDate: string;
  reference: string;
  priority: string;
  type: string;
}

const initialFilters: AppliedFilters = {
  category: "",
  status: "",
  fromDate: "",
  toDate: "",
  reference: "",
  priority: "",
  type: "",
};

export default function Home() {
  const { data: metadata } = useSupportMetadata();

  const [activeTab, setActiveTab] = useState<StatusFilter>("unread");
  const [filtersOpen, setFiltersOpen] = useState(true);

  // Draft filters
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [reference, setReference] = useState("");
  const [priority, setPriority] = useState("");
  const [type, setType] = useState("");

  // Applied filters
  const [appliedFilters, setAppliedFilters] =
    useState<AppliedFilters>(initialFilters);

  // Pagination and sorting
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const [sortBy] = useState("createdAt");
  const [sortDirection] = useState<"asc" | "desc">("desc");

  const queryParams = useMemo(() => {
    const params: Record<string, string | number | boolean> = {
      page,
      pageSize,
      sortBy,
      sortDirection,
    };

    if (activeTab === "unread") {
      params.unread = true;
    } else if (activeTab !== "all") {
      params.status = activeTab;
    } else if (appliedFilters.status) {
      params.status = appliedFilters.status;
    }

    if (appliedFilters.category) {
      params.category = appliedFilters.category;
    }

    if (appliedFilters.priority) {
      params.priority = appliedFilters.priority;
    }

    if (appliedFilters.type) {
      params.type = appliedFilters.type;
    }

    if (appliedFilters.reference.trim()) {
      params.reference = appliedFilters.reference.trim();
    }

    if (appliedFilters.fromDate) {
      params.fromDate = appliedFilters.fromDate;
    }

    if (appliedFilters.toDate) {
      params.toDate = appliedFilters.toDate;
    }

    return params;
  }, [page, pageSize, sortBy, sortDirection, activeTab, appliedFilters]);

  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useSupportRequests(queryParams);

  const applyFilters = () => {
    setAppliedFilters({
      category,
      status,
      fromDate,
      toDate,
      reference,
      priority,
      type,
    });

    setActiveTab("all");
    setPage(1);
  };

  const resetFilters = () => {
    setCategory("");
    setStatus("");
    setFromDate("");
    setToDate("");
    setReference("");
    setPriority("");
    setType("");

    setAppliedFilters(initialFilters);
    setActiveTab("all");
    setPage(1);
  };

  const handleTabChange = (tab: StatusFilter) => {
    setActiveTab(tab);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
  };

  const totalItems = data?.pagination.totalItems ?? 0;

  return (
    <Dashboard
      header={<SupportHeader />}
      categoryNavigation={<CategoryNavigation />}
      requestHeader={null}
      filters={
        <RequestFilters
          metadata={metadata}
          category={category}
          status={status}
          fromDate={fromDate}
          toDate={toDate}
          reference={reference}
          priority={priority}
          type={type}
          setCategory={setCategory}
          setStatus={setStatus}
          setFromDate={setFromDate}
          setToDate={setToDate}
          setReference={setReference}
          setPriority={setPriority}
          setType={setType}
          filtersOpen={filtersOpen}
          setFiltersOpen={setFiltersOpen}
          applyFilters={applyFilters}
          resetFilters={resetFilters}
        />
      }
      tabs={
        <RequestTabs
          activeTab={activeTab}
          onChange={handleTabChange}
          counts={data?.statusCounts}
        />
      }
      requestList={
        isLoading && !data ? (
          <RequestLoading />
        ) : isError && !data ? (
          <RequestErrorState
            message={
              error instanceof Error
                ? error.message
                : "Unable to load support requests."
            }
            onRetry={() => refetch()}
            isRetrying={isFetching}
          />
        ) : data?.items && data.items.length > 0 ? (
          <div>
            {isFetching && (
              <div className="h-0.5 w-full overflow-hidden bg-blue-50">
                <div className="h-full w-1/3 animate-pulse bg-blue-500" />
              </div>
            )}

            <RequestTable requests={data.items} />
          </div>
        ) : (
          <RequestEmptyState />
        )
      }
      pagination={
        data && data.items.length > 0 ? (
          <Pagination
            page={data.pagination.page}
            totalPages={data.pagination.totalPages}
            totalItems={data.pagination.totalItems}
            pageSize={data.pagination.pageSize}
            onPageChange={handlePageChange}
          />
        ) : null
      }
    />
  );
}
