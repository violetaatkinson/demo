type ImagePlaceholderProps = {
  label: string;
  className?: string;
};

export default function ImagePlaceholder({
  label,
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-black/15 bg-black/[0.03] text-center ${className}`}
    >
      <span className="px-4 text-xs font-medium text-lambda-muted">
        {label}
      </span>
    </div>
  );
}