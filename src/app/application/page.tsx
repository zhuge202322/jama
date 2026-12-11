import type { Metadata } from "next";

const refundEmail = "photo88@luminavoyagetech.com";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "Refund eligibility, how to request a refund, and how Lumina Voyage processes refund requests.",
  alternates: { canonical: "/application" },
};

export default function ApplicationPage() {
  return (
    <article className="legal-page">
      <div className="narrow">
        <h1>Refund Policy</h1>
        <p>Lumina Voyage Tech</p>
        <p>
          At Lumina Voyage, we strive to provide our customers with a pleasant and
          satisfying photo booth experience. We understand that issues may
          occasionally arise, and we are committed to addressing refund requests
          fairly and promptly.
        </p>

        <h2>1. Refund Eligibility</h2>
        <p>Customers may request a refund under the following circumstances:</p>
        <ul className="prose-list">
          <li>Payment was successfully charged, but the photo booth service was not provided.</li>
          <li>Technical issues or machine malfunctions prevented the completion of the photo booth experience.</li>
          <li>Duplicate or incorrect charges occurred.</li>
          <li>Other reasonable circumstances, subject to review on a case-by-case basis.</li>
        </ul>

        <h2>2. How to Request a Refund</h2>
        <p>
          If you would like to request a refund, please contact us via email at{" "}
          <a href={`mailto:${refundEmail}`}>{refundEmail}</a>.
        </p>
        <p>To help us process your request efficiently, please provide:</p>
        <ul className="prose-list">
          <li>Your name and contact information.</li>
          <li>Date and location of the transaction.</li>
          <li>Transaction amount and payment reference (if available).</li>
          <li>A brief description of the issue.</li>
        </ul>

        <h2>3. Refund Processing</h2>
        <p>
          We will review and respond to refund requests within 5 business days
          of receiving your email.
        </p>
        <p>
          If your refund is approved, the refund will generally be issued to your
          original payment method. The time required for the refunded amount to
          appear in your account may vary depending on your bank or payment provider.
        </p>

        <h2>4. Contact Us</h2>
        <p>For any questions or refund requests, please contact:</p>
        <address>
          Lumina Voyage<br />
          Email: <a href={`mailto:${refundEmail}`}>{refundEmail}</a><br />
          Website: <a href="http://www.luminavoyagetech.com">www.luminavoyagetech.com</a>
        </address>
      </div>
    </article>
  );
}
