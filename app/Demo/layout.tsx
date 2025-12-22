import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Features - Cybersecurity Platform",
  description:
    "Advanced AI-powered security features and threat detection tools",
};

export default function AIFeaturesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-black">
      {/* Grid background */}
      <div
        className="absolute inset-0 [background-size:20px_20px] 
        [background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]
        dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
      />

      {/* Radial gradient overlay */}
      <div className="pointer-events-none absolute inset-0 bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
