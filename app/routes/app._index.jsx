import { useEffect, useState } from "react";
import { useLoaderData, useLocation } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { DigitalAnumatiDashboard } from "../components/DigitalAnumatiUI";
import {
  loadAppDashboardData,
  saveHeadScriptAction,
} from "../utils/digitalAnumati.server";

export const loader = async ({ request }) => {
  const { admin, session } = await authenticate.admin(request);
  const url = new URL(request.url);
  const tabParam = url.searchParams.get("tab");
  const initialTab = tabParam === "add-script" ? "add-script" : "overview";
  const data = await loadAppDashboardData(admin, session);
  return { ...data, initialTab };
};

export const shouldRevalidate = ({
  currentUrl,
  nextUrl,
  defaultShouldRevalidate,
}) => {
  if (
    currentUrl.pathname === nextUrl.pathname &&
    currentUrl.searchParams.get("tab") !== nextUrl.searchParams.get("tab")
  ) {
    return false;
  }
  return defaultShouldRevalidate;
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

export default function AppIndexPage() {
  const { headScript, shop, themeEditorUrl, liveStoreUrl, initialTab } =
    useLoaderData();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(initialTab || "overview");

  useEffect(() => {
    const tabParam = new URLSearchParams(location.search).get("tab");
    if (tabParam === "add-script") {
      setActiveTab("add-script");
    } else if (location.search !== undefined) {
      setActiveTab(initialTab || "overview");
    }
  }, [location.search, initialTab]);

  const handleTabChange = (nextTab) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextTab === "add-script") {
        url.searchParams.set("tab", "add-script");
      } else {
        url.searchParams.delete("tab");
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <DigitalAnumatiDashboard
      activeTab={activeTab}
      onTabChange={handleTabChange}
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
