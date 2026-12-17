import { useLoaderData } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { AddScriptView } from "../components/DigitalAnumatiUI";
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
  return saveHeadScriptAction(admin, formData);
};

export default function AppAddScriptPage() {
  const { headScript, themeEditorUrl, liveStoreUrl } = useLoaderData();

  return (
    <AddScriptView
      headScript={headScript}
      themeEditorUrl={themeEditorUrl}
      liveStoreUrl={liveStoreUrl}
    />
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
