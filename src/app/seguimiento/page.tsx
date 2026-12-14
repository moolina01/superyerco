import { Suspense } from "react";
import type { Metadata } from "next";
import { PageSkeleton } from "@/components/PageSkeleton";
import { TrackingView } from "@/components/tracking/TrackingView";

export const metadata: Metadata = { title: "Seguimiento de pedido · Yerko Mayorista" };

export default function TrackingPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <TrackingView />
    </Suspense>
  );
}
