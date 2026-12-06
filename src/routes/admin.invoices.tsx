import { createFileRoute } from "@tanstack/react-router";
import { InvoicesPage } from "@/features/admin/invoices";
import { pageHead } from "@/lib/page-meta";
export const Route = createFileRoute("/admin/invoices")({
  head: () => ({
    meta: [
      ...pageHead(
        "Training invoices & collections",
        "Toliv local training documents, receivables and refundable deposit ledger. No real payment or tax-compliance claim.",
      ).meta,
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: InvoicesPage,
});
