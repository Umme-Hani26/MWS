
import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#FAF9F6] py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            Loading shop...
          </div>
        </main>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
