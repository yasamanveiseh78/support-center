
export type Category = "flight" | "hotel" | "rail" | "other";

export type Status = "open" | "in_process" | "need_reply" | "closed";

export type Priority = "low" | "medium" | "high";

export interface SelectOption {
  value: string;
  label: string;
}

export interface CategoryOption extends SelectOption {
  types: SelectOption[];
}

export interface SupportMetadata {
  categories: CategoryOption[];
  statuses: SelectOption[];
  priorities: SelectOption[];
  recordCount: number;
  dateRange: {
    from: string;
    to: string;
  };
  maxPageSize: number;
  timeZone: string;
  createPersists: boolean;
  scenarios: string[];
}

export interface Requester {
  id: string;
  displayName: string;
  agencyName: string;
}

export interface Assignee {
  id: string;
  displayName: string;
}

export interface Booking {
  currency: string;
  totalAmount: number;
  passengerCount: number;
  bookingStatus: string;
  provider: string;
  city?: string;
  hotelName?: string;
  checkIn?: string;
  checkOut?: string;
  roomCount?: number;
  origin?: string;
  destination?: string;
  departureAt?: string;
  airline?: string;
  flightNumber?: string;
  pnr?: string;
  trainNumber?: string;
}

export interface SupportRequest {
  id: string;
  reference: string;
  poNumber: string;
  category: Category;
  type: string;
  title: string;
  subtitle: string;
  priority: Priority;
  status: Status;
  isUnread: boolean;
  createdAt: string;
  updatedAt: string;
  assignee: Assignee | null;
  requester: Requester;
  messageCount: number;
  attachmentCount: number;
  booking: Booking;
}

export interface SupportMessage {
  id: string;
  senderType: string;
  senderName: string;
  body: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  downloadUrl: string | null;
}

export interface TimelineEvent {
  event: string;
  status: Status;
  createdAt: string;
  actor: string;
}

export interface SupportRequestDetail extends SupportRequest {
  description: string;
  messages: SupportMessage[];
  attachments: Attachment[];
  timeline: TimelineEvent[];
}

export interface SupportRequestsResponse {
  items: SupportRequest[];
  pagination: {
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
  statusCounts: {
    open: number;
    in_process: number;
    need_reply: number;
    closed: number;
    all: number;
    unread: number;
  };
}
