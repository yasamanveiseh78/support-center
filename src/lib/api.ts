
import type {
  SupportMetadata,
  SupportRequestsResponse,
  SupportRequestDetail,
} from "@/types/support";

const API_BASE_URL = "https://ababilb2b.ir";

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      typeof result === "string"
        ? result
        : JSON.stringify(
            result ?? {
              status: response.status,
              message: response.statusText,
            }
          )
    );
  }

  return result as T;
}

// دریافت اطلاعات دسته‌بندی‌ها و فیلترها
export function getSupportMetadata() {
  return fetchApi<SupportMetadata>(
    "/api/mock/support/metadata"
  );
}

// دریافت لیست درخواست‌ها
export function getSupportRequests(
  params: Record<string, string | number | boolean>
) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(key, String(value));
  });

  return fetchApi<SupportRequestsResponse>(
    `/api/mock/support/requests?${searchParams.toString()}`
  );
}

// دریافت جزئیات یک درخواست
export function getSupportRequestDetail(id: string) {
  return fetchApi<SupportRequestDetail>(
    `/api/mock/support/requests/${id}`
  );
}

// اطلاعات موردنیاز برای ثبت درخواست
export interface CreateSupportRequestPayload {
  category: string;
  type: string;
  priority: string;
  subject: string;
  poNumber: string;
  description: string;
}

// ثبت درخواست جدید
export function createSupportRequest(
  data: CreateSupportRequestPayload
) {
  return fetchApi<SupportRequestDetail>(
    "/api/mock/support/requests",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(data),
    }
  );
}
