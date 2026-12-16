
import { useQuery } from "@tanstack/react-query";

import {
  getSupportMetadata,
  getSupportRequests,
  getSupportRequestDetail,
} from "@/lib/api";

export function useSupportMetadata() {
  return useQuery({
    queryKey: ["support", "metadata"],
    queryFn: getSupportMetadata,
  });
}

export function useSupportRequests(
  params: Record<string, string | number | boolean>
) {
  return useQuery({
    queryKey: ["support", "requests", params],
    queryFn: () => getSupportRequests(params),
    placeholderData: (previousData) => previousData,
  });
}

export function useSupportRequestDetail(id: string) {
  return useQuery({
    queryKey: ["support", "request", id],
    queryFn: () => getSupportRequestDetail(id),
    enabled: Boolean(id),
  });
}
