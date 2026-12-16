
import { getSupportMetadata } from "@/lib/api";

import SupportHeader from "@/components/layout/SupportHeader";
import CategoryNavigation from "@/components/layout/CategoryNavigation";
import CreateRequest from "@/components/template/CreateRequest";
import CreateRequestFormContainer from "@/components/module/CreateRequestFormContainer";

export const instant = false;

export default async function NewRequestPage() {
  const metadata = await getSupportMetadata();

  return (
    <CreateRequest
      header={<SupportHeader />}
      categoryNavigation={<CategoryNavigation />}
      pageHeader={
        <div className="mb-6">
          <h1 className="text-xl font-bold text-slate-800">
            Create New Request
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Submit a new support request and our team will assist you.
          </p>
        </div>
      }
      form={<CreateRequestFormContainer metadata={metadata} />}
    />
  );
}
