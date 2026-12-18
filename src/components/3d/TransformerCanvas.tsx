
"use client";

import dynamic from "next/dynamic";

const TransformerScene = dynamic(
  () => import("@/components/3d/TransformerScene"),
  {
    ssr: false,
    loading: () => (
      <div className="transformer-loading">
        Preparing 3D transformer...
      </div>
    ),
  }
);

export default function TransformerCanvas() {
  return <TransformerScene />;
}
