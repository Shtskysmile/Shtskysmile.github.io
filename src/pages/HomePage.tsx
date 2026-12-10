import { lazy, Suspense, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import Grid from "@/components/layout/Grid";
import ProfileCard from "@/components/ProfileCard";
import HeadpatCard from "@/components/HeadpatCard";
import SitePurpose from "@/components/SitePurpose";
import BackToTop from "@/components/BackToTop";
import Skeleton from "@/components/ui/Skeleton";
import { useLenis } from "@/hooks/useLenis";

// 项目板块暂时隐藏，需要时取消下面这行注释
// const ProjectList = lazy(() => import("@/components/ProjectList"));
const BlogList = lazy(() => import("@/components/BlogList"));
const Live2DWidget = lazy(() => import("@/components/Live2DWidget"));

// 项目板块暂时隐藏，需要时取消整段注释
// function ProjectListFallback() {
//   return (
//     <div className="flex flex-col gap-4">
//       <Skeleton className="h-8 w-48" />
//       {Array.from({ length: 3 }).map((_, i) => (
//         <Skeleton key={i} className="h-32 w-full" />
//       ))}
//     </div>
//   );
// }

function BlogListFallback() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-8 w-32" />
      {Array.from({ length: 2 }).map((_, i) => (
        <Skeleton key={i} className="h-24 w-full" />
      ))}
    </div>
  );
}

export default function HomePage() {
  // Smooth scroll only on the home page – blog pages don't need it
  const { scrollTo } = useLenis();
  const [mountLive2D, setMountLive2D] = useState(false);

  // 延迟加载 Live2D（661KB JS + 1.2MB 贴图 + WebGL），避免阻塞首屏渲染与滚动交互
  useEffect(() => {
    const ric = window.requestIdleCallback;
    if (typeof ric === "function") {
      const id = ric(() => setMountLive2D(true), { timeout: 1500 });
      return () => window.cancelIdleCallback?.(id);
    }
    const timer = setTimeout(() => setMountLive2D(true), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Helmet>
        <title>Shtskysmile 的个人主页</title>
        <meta name="description" content="Shtskysmile 的个人主页 - 记录我的项目、技能与文章。" />
        <link rel="canonical" href="https://shtskysmile.github.io/" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Shtskysmile 的个人主页" />
        <meta property="og:description" content="记录我的项目、技能与文章。" />
        <meta property="og:url" content="https://shtskysmile.github.io/" />
        <meta property="og:image" content="https://shtskysmile.github.io/images/covers/cover.jpg" />
        <meta property="og:image:width" content="1280" />
        <meta property="og:image:height" content="720" />
        <meta property="og:locale" content="zh_CN" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Shtskysmile 的个人主页" />
        <meta name="twitter:description" content="记录我的项目、技能与文章。" />
        <meta
          name="twitter:image"
          content="https://shtskysmile.github.io/images/covers/cover.jpg"
        />

        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Shtskysmile",
            url: "https://shtskysmile.github.io",
            sameAs: ["https://github.com/Shtskysmile"],
          })}
        </script>
      </Helmet>

      <Grid
        left={
          <>
            <ProfileCard />
            <HeadpatCard />
          </>
        }
        right={
          <>
            <SitePurpose />
            {/* 项目板块暂时隐藏，需要时取消注释
            <Suspense fallback={<ProjectListFallback />}>
              <ProjectList />
            </Suspense>
            */}
            <Suspense fallback={<BlogListFallback />}>
              <BlogList />
            </Suspense>
          </>
        }
      />
      <BackToTop onScrollTop={() => scrollTo(0)} />
      {mountLive2D && (
        <Suspense fallback={null}>
          <Live2DWidget />
        </Suspense>
      )}
    </>
  );
}
