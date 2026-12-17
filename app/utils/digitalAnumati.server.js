const ALLOWED_SCRIPT_HOSTS = new Set([
  "consent.digitalanumati.com",
  "cdn.digitalanumati.com",
  "digitalanumati.com",
  "www.digitalanumati.com",
]);

const THEME_EMBED_UID = "6044d8bf-0ebd-7ea5-ebdc-9c45f4c2237a98c97362";
const SAFE_ID_REGEX = /^[A-Za-z0-9._-]{3,128}$/;

function decodeHtmlEntities(input) {
  return input
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&");
}

function normalizeHttpsUrl(rawUrl) {
  let candidate = rawUrl.trim();
  if (candidate.startsWith("//")) {
    candidate = `https:${candidate}`;
  }
  const parsed = new URL(candidate);
  if (parsed.protocol !== "https:" || !ALLOWED_SCRIPT_HOSTS.has(parsed.hostname)) {
    return null;
  }
  return parsed;
}

function extractAttrValue(attrs, attrRegex) {
  const match = attrs.match(attrRegex);
  if (!match) return "";
  return (match[1] ?? match[2] ?? match[3] ?? "").trim();
}

/**
 * Validate and sanitize Digital Anumati Header Script input (full <script> tag,
 * HTTPS script URL, or plain Site Key / Application ID), matching the WordPress
 * plugin's sanitization rules while restricting script hosts to digitalanumati.com.
 */
export function validateAndNormalizeScript(rawInput) {
  let content = (rawInput || "").toString().trim();
  if (!content) {
    return { valid: true, value: "", siteKey: "", applicationId: "" };
  }

  // Decode HTML-encoded <script> tags if pasted from escaped docs.
  if (!/<script/i.test(content) && /&lt;script/i.test(content)) {
    content = decodeHtmlEntities(content).trim();
  }

  const scriptRegex = /<script\b([^>]*)(?:\/>|>([\s\S]*?)<\/script>)/gi;
  const scriptMatches = [...content.matchAll(scriptRegex)];

  if (!scriptMatches.length) {
    // Plain Site Key / Application ID
    if (!content.includes("<") && !content.includes(">") && !/^(?:https?:)?\/\//i.test(content)) {
      if (!SAFE_ID_REGEX.test(content)) {
        return {
          valid: false,
          error: "Please enter a valid Digital Anumati <script> tag, HTTPS script URL, or Site Key.",
        };
      }
      return {
        valid: true,
        value: content,
        siteKey: content,
        applicationId: content,
      };
    }

    // Plain HTTPS JavaScript URL (including protocol-relative //)
    let parsedUrl = null;
    try {
      parsedUrl = normalizeHttpsUrl(content);
    } catch {
      parsedUrl = null;
    }

    if (!parsedUrl) {
      return {
        valid: false,
        error: "Only official Digital Anumati HTTPS script URLs (digitalanumati.com) are allowed.",
      };
    }

    const urlSiteKey =
      parsedUrl.searchParams.get("siteKey") ||
      parsedUrl.searchParams.get("site_key") ||
      "";
    const urlAppId =
      parsedUrl.searchParams.get("applicationId") ||
      parsedUrl.searchParams.get("application_id") ||
      "";

    if (!SAFE_ID_REGEX.test(urlSiteKey) && !SAFE_ID_REGEX.test(urlAppId)) {
      return {
        valid: false,
        error: "Script URL must include a valid siteKey or applicationId parameter, or paste the full <script> tag.",
      };
    }

    return {
      valid: true,
      value: parsedUrl.toString(),
      siteKey: urlSiteKey || urlAppId,
      applicationId: urlAppId || urlSiteKey,
    };
  }

  const cleanTags = [];
  let extractedSiteKey = "";
  let extractedAppId = "";

  for (const match of scriptMatches) {
    const attrsRaw = match[1] || "";
    const innerJs = (match[2] || "").trim();

    if (innerJs) {
      return {
        valid: false,
        error: "Inline JavaScript is not allowed. Please paste an external HTTPS Digital Anumati <script> tag.",
      };
    }

    const srcRaw = extractAttrValue(
      attrsRaw,
      /(?<![a-zA-Z0-9_-])src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
    );
    let parsedSrc = null;
    try {
      parsedSrc = srcRaw ? normalizeHttpsUrl(srcRaw) : null;
    } catch {
      parsedSrc = null;
    }

    if (!parsedSrc) {
      return {
        valid: false,
        error: "Each <script> tag must have an official Digital Anumati HTTPS src URL.",
      };
    }

    const tagSiteKey = extractAttrValue(
      attrsRaw,
      /data-site-key\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
    );
    const tagAppId = extractAttrValue(
      attrsRaw,
      /(?<![a-zA-Z0-9_-])(?:data-)?application-id\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
    );

    if (tagSiteKey && !SAFE_ID_REGEX.test(tagSiteKey)) {
      return { valid: false, error: "Invalid data-site-key attribute value." };
    }
    if (tagAppId && !SAFE_ID_REGEX.test(tagAppId)) {
      return { valid: false, error: "Invalid application-id attribute value." };
    }

    if (tagSiteKey && !extractedSiteKey) extractedSiteKey = tagSiteKey;
    if (tagAppId && !extractedAppId) extractedAppId = tagAppId;

    const parts = [];
    if (/\basync\b/i.test(attrsRaw)) parts.push("async");
    if (/\bdefer\b/i.test(attrsRaw)) parts.push("defer");
    parts.push(`src="${parsedSrc.toString()}"`);

    const idAttr = extractAttrValue(
      attrsRaw,
      /(?<![a-zA-Z0-9_-])id\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i
    );
    if (idAttr && SAFE_ID_REGEX.test(idAttr)) {
      parts.push(`id="${idAttr}"`);
    }
    if (tagSiteKey) {
      parts.push(`data-site-key="${tagSiteKey}"`);
    }
    if (tagAppId) {
      const hasDataPrefix = /\bdata-application-id\s*=/i.test(attrsRaw);
      parts.push(`${hasDataPrefix ? "data-application-id" : "application-id"}="${tagAppId}"`);
    }

    cleanTags.push(`<script ${parts.join(" ")}></script>`);
  }

  if (!extractedSiteKey && !extractedAppId) {
    return {
      valid: false,
      error: "Digital Anumati script must include a valid data-site-key or application-id.",
    };
  }

  return {
    valid: true,
    value: cleanTags.join("\n"),
    siteKey: extractedSiteKey || extractedAppId,
    applicationId: extractedAppId || extractedSiteKey,
  };
}

export async function loadAppDashboardData(admin, session) {
  let headScript = "";
  try {
    const response = await admin.graphql(
      `#graphql
      query GetAppInstallationScript {
        currentAppInstallation {
          metafield(namespace: "abymdac", key: "head_script") {
            value
          }
        }
      }`
    );
    const data = await response.json();
    headScript = data.data?.currentAppInstallation?.metafield?.value || "";
  } catch (error) {
    console.error("Error fetching app metafield:", error);
  }

  const shop = session.shop || "";
  const shopHandle = shop ? shop.replace(".myshopify.com", "") : "";
  const themeEditorUrl = shop
    ? `https://admin.shopify.com/store/${shopHandle}/themes/current/editor?context=apps&activateAppId=${THEME_EMBED_UID}/digital-anumati-consent`
    : "https://admin.shopify.com/store/current/themes/current/editor?context=apps";
  const liveStoreUrl = shop ? `https://${shop}` : "https://www.digitalanumati.com/";

  return {
    headScript,
    shop,
    themeEditorUrl,
    liveStoreUrl,
  };
}

export async function saveHeadScriptAction(admin, formData) {
  const headScript = (formData.get("head_script") || "").toString();
  const validation = validateAndNormalizeScript(headScript);

  if (!validation.valid) {
    return { success: false, error: validation.error, headScript };
  }

  try {
    const appInstallRes = await admin.graphql(
      `#graphql
      query GetAppInstallationId {
        currentAppInstallation {
          id
          metafield(namespace: "abymdac", key: "head_script") {
            id
          }
        }
      }`
    );
    const appInstallData = await appInstallRes.json();
    const appInstallation = appInstallData.data?.currentAppInstallation;
    const ownerId = appInstallation?.id;
    const existingMetafieldId = appInstallation?.metafield?.id;

    if (!ownerId) {
      return { success: false, error: "Unable to find app installation ID", headScript };
    }

    if (validation.value) {
      const setRes = await admin.graphql(
        `#graphql
        mutation SetHeadScript($metafields: [MetafieldsSetInput!]!) {
          metafieldsSet(metafields: $metafields) {
            metafields {
              key
              value
            }
            userErrors {
              field
              message
            }
          }
        }`,
        {
          variables: {
            metafields: [
              {
                ownerId,
                namespace: "abymdac",
                key: "head_script",
                type: "multi_line_text_field",
                value: validation.value,
              },
            ],
          },
        }
      );
      const setResult = await setRes.json();
      if (setResult.data?.metafieldsSet?.userErrors?.length) {
        return {
          success: false,
          error: setResult.data.metafieldsSet.userErrors[0].message,
          headScript,
        };
      }
    } else if (existingMetafieldId) {
      await admin.graphql(
        `#graphql
        mutation DeleteMetafield($input: MetafieldDeleteInput!) {
          metafieldDelete(input: $input) {
            deletedId
            userErrors {
              field
              message
            }
          }
        }`,
        {
          variables: {
            input: { id: existingMetafieldId },
          },
        }
      );
    }

    return {
      success: true,
      cleared: !validation.value,
      headScript: validation.value,
    };
  } catch (error) {
    console.error("Error saving script:", error);
    return {
      success: false,
      error: error.message || "Failed to save script",
      headScript,
    };
  }
}
