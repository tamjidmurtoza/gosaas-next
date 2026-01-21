"use client";

import { useParams } from "next/navigation";
import LayoutStyle7 from "@/ui/Layout/LayoutStyle7";
import BlogDetailsPage from "@/pages/BlogDetailsPage";

export default function BlogDetailsPageRoute() {
  const params = useParams();
  return (
    <LayoutStyle7>
      <BlogDetailsPage />
    </LayoutStyle7>
  );
}
