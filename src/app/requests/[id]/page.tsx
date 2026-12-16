
import { notFound } from "next/navigation";

import { getSupportRequestDetail } from "@/lib/api";
import { useSupportRequestDetail } from "@/hooks/useSupport";
import SupportHeader from "@/components/layout/SupportHeader";
import CategoryNavigation from "@/components/layout/CategoryNavigation";
import RequestDetails from "@/components/template/RequestDetails";
import RequestInformation from "@/components/module/RequestInformation";
import BookingInformation from "@/components/module/BookingInformation";
import RequestMessages from "@/components/module/RequestMessages";
import RequestAttachments from "@/components/module/RequestAttachments";
import RequestTimeline from "@/components/module/RequestTimeline";
export const instant = false;

interface RequestDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function RequestDetailsPage({
  params,
}: RequestDetailsPageProps) {
  const { id } = await params;

  let request;

  try {
    request = await getSupportRequestDetail(id);
  } catch {
    notFound();
  }

  return (
    <RequestDetails
      header={<SupportHeader />}
      categoryNavigation={<CategoryNavigation />}
      requestInformation={
        <RequestInformation
          reference={request.reference}
          title={request.title}
          description={request.description}
          status={request.status}
          priority={request.priority}
          createdAt={request.createdAt}
        />
      }
      bookingInformation={
        <BookingInformation
          booking={request.booking}
          category={request.category}
        />
      }
      messages={<RequestMessages messages={request.messages} />}
      attachments={<RequestAttachments attachments={request.attachments} />}
      timeline={<RequestTimeline timeline={request.timeline} />}
    />
  );
}
