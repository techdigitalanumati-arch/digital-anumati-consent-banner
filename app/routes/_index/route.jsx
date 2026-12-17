import { redirect, Form, useLoaderData } from "react-router";
import { login } from "../../shopify.server";
import styles from "./styles.module.css";

export const loader = async ({ request }) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function App() {
  const { showForm } = useLoaderData();

  return (
    <div className={styles.index}>
      <div className={styles.content}>
        <h1 className={styles.heading}>Digital Anumati Consent Banner</h1>
        <p className={styles.text}>
          Enable India DPDP Act 2023 &amp; DPDP Rules 2025 compliant cookie and
          tracking consent on your Shopify storefront in minutes.
        </p>
        {showForm && (
          <Form className={styles.form} method="post" action="/auth/login">
            <label className={styles.label}>
              <span>Shop domain</span>
              <input className={styles.input} type="text" name="shop" />
              <span>e.g: my-shop-domain.myshopify.com</span>
            </label>
            <button className={styles.button} type="submit">
              Log in
            </button>
          </Form>
        )}
        <ul className={styles.list}>
          <li>
            <strong>DPDP Act &amp; Rules Compliant</strong>. Display clear,
            granular consent notices tailored for India&apos;s Digital Personal
            Data Protection requirements.
          </li>
          <li>
            <strong>Pre-Consent Script Blocking</strong>. Automatically blocks
            third-party tracking scripts until visitors grant explicit consent.
          </li>
          <li>
            <strong>Theme App Embed</strong>. Installs cleanly in your Online
            Store 2.0 theme without modifying theme code.
          </li>
        </ul>
      </div>
    </div>
  );
}
