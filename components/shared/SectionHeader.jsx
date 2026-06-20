import { cn } from "@/lib/utils";

export default function SectionHeader({
  badge,
  title,
  titleHighlight,
  subtitle,
  centered = true,
  className,
}) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      {badge && (
        <span className="inline-block px-4 py-1.5 text-xs font-bold text-gray-800 border border-gray-800 rounded-full mb-4">
          {badge}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
        {title}{" "}
        {titleHighlight && (
          <span className="gradient-brand-text">{titleHighlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
