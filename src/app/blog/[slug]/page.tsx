'use client';

import LayoutStyle7 from '@/ui/Layout/LayoutStyle7';
import BlogDetailsPage from '@/pages/BlogDetailsPage';

export default function BlogDetailsPageRoute({ params }: { params: { slug: string } }) {
  return (
    <LayoutStyle7>
      <BlogDetailsPage />
    </LayoutStyle7>
  );
}
