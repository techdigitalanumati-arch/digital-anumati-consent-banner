import { useState } from "react";
import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { DigitalAnumatiDashboard } from "../components/DigitalAnumatiUI";
import {
  loadAppDashboardData,
  saveHeadScriptAction,
} from "../utils/digitalAnumati.server";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  return loadAppDashboardData(admin, session);
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const formData = await request.formData();
  const result = await saveHeadScriptAction(admin, formData);

  const accept = request.headers.get("Accept") || "";
  if (accept.includes("application/json")) {
    return Response.json(result);
  }
  return result;
};

export default function AppAddScriptPage() {
  const { headScript, shop, themeEditorUrl, liveStoreUrl } = useLoaderData();
  const [activeTab, setActiveTab] = useState("add-script");

  return (
    <DigitalAnumatiDashboard
      activeTab={activeTab}
      onTabChange={setActiveTab}
      initialHeadScript={headScript}
      shop={shop}
      themeEditorUrl={themeEditorUrl}
      liveStoreUrl={liveStoreUrl}
    />
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
