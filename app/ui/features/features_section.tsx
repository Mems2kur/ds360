import { cn } from "../../lib/utils/tw.merge";
import {
  IconBrain,
  IconLock,
  IconClock,
  IconSatellite,
  IconShieldLock,
  IconSearch,
  IconDashboard,
  IconCircleCheck,
  IconEye,
} from "@tabler/icons-react";
export function FeaturesSectionDemo() {
  const securityFeatures = [
    {
      title: "AI-Powered Threat Detection",
      details: [
        "Uses ML algorithms for early warning",
        "Real-time threat intelligence",
        "Predictive analytics",
        "Behavioral anomaly detection",
      ],
      icon: <IconBrain size={24} />,
    },
    {
      title: "Dark Web Scanning",
      details: [
        "Continuously monitors dark web forums and data dumps",
        "Stolen credential detection",
        "Threat actor monitoring",
        "Data breach alerts",
      ],
      icon: <IconLock size={24} />,
    },
    {
      title: "Real-Time Alerts & Network Monitoring",
      details: [
        "Live system behavior anomaly detection",
        "24/7 network surveillance",
        "Instant incident alerts",
        "Automated threat response",
      ],
      icon: <IconClock size={24} />,
    },
    {
      title: "Satellite-Aided Surveillance",
      details: [
        "Integration with satellite feeds",
        "National infrastructure tracking",
        "Geospatial threat analysis",
        "Global threat mapping",
      ],
      icon: <IconSatellite size={24} />,
    },
    {
      title: "Deepfake Detection & Prevention",
      details: [
        "NLP & computer vision for fake media recognition",
        "Media authenticity verification",
        "Tamper-proof evidence collection",
        "Real-time media analysis",
      ],
      icon: <IconEye size={24} />,
    },
    {
      title: "Phishing Link Identification",
      details: [
        "URL scanners and blacklists powered by AI",
        "Email protection systems",
        "User education modules",
        "Real-time link analysis",
      ],
      icon: <IconShieldLock size={24} />,
    },
    {
      title: "Digital Forensics & Investigation",
      details: [
        "Collect, analyze, and visualize digital evidence",
        "Incident reconstruction",
        "Legal-grade reporting",
        "Chain of custody management",
      ],
      icon: <IconSearch size={24} />,
    },
    {
      title: "Secure Cloud Dashboard",
      details: [
        "AWS-Powered centralized threat intelligence",
        "Customizable dashboards",
        "Role-based access control",
        "Real-time security analytics",
      ],
      icon: <IconDashboard size={24} />,
    },
  ];

  return (
    <section
      id="features"
      className="relative z-10 flex min-h-screen flex-col items-center justify-center py-20"
    >
      {/* Header */}
      <div className="mb-16 text-center">
        <h2 className="text-4xl font-bold text-neutral-800 md:text-5xl lg:text-6xl dark:text-white">
          Features
        </h2>
        <p className="mt-4 text-sm font-semibold text-neutral-600 dark:text-neutral-400">
          Comprehensive security solutions powered by advanced technology
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid max-w-7xl grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {securityFeatures.map((feature, index) => (
          <Feature key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </section>
  );
}

const Feature = ({
  title,
  details,
  icon,
  index,
}: {
  title: string;
  details: string[];
  icon: React.ReactNode;
  index: number;
}) => {
  return (
    <div
      className={cn(
        "flex flex-col py-10 relative group/feature dark:border-neutral-800 lg:border-r",
        (index === 0 || index === 4) && "lg:border-l dark:border-neutral-800",
        index < 4 && "lg:border-b dark:border-neutral-800"
      )}
    >
      {index < 4 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-100 to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100 dark:from-neutral-800" />
      )}
      {index >= 4 && (
        <div className="pointer-events-none absolute inset-0 h-full w-full bg-gradient-to-b from-neutral-100 to-transparent opacity-0 transition duration-200 group-hover/feature:opacity-100 dark:from-neutral-800" />
      )}
      <div className="relative z-10 mb-4 px-10 text-neutral-600 dark:text-neutral-400">
        {icon}
      </div>
      <div className="relative z-10 mb-2 px-10 text-lg font-bold">
        <div className="absolute inset-y-0 left-0 h-6 w-1 rounded-br-full rounded-tr-full bg-neutral-300 transition-all duration-200 group-hover/feature:h-8 group-hover/feature:bg-blue-500 dark:bg-neutral-700" />
        <span className="inline-block text-neutral-800 transition duration-200 group-hover/feature:translate-x-2 dark:text-neutral-100">
          {title}
        </span>
      </div>
      <ul className="relative z-10 space-y-2 px-10 text-sm text-neutral-600 dark:text-neutral-300">
        {details.map((detail, i) => (
          <li key={i} className="flex items-start">
            <IconCircleCheck className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-blue-500" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
