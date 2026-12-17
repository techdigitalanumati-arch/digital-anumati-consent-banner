import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { OverviewView } from "../components/DigitalAnumatiUI";
import { loadAppDashboardData } from "../utils/digitalAnumati.server";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  return loadAppDashboardData(admin, session);
};

export default function AppOverviewPage() {
  const { headScript, shop, themeEditorUrl } = useLoaderData();

  return (
    <OverviewView
      headScript={headScript}
      shop={shop}
      themeEditorUrl={themeEditorUrl}
    />
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
