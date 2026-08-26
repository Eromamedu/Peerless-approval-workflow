interface SkeletonProps {
  className?: string;
  rounded?: "none" | "sm" | "md" | "lg" | "full";
}

export default function Skeleton({
  className = "",
  rounded = "md",
}: SkeletonProps) {
  const roundedStyles = {
    none: "rounded-none",
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    full: "rounded-full",
  };

  return (
    <div
      aria-hidden="true"
      className={`
        animate-pulse
        bg-white/[0.08]
        ${roundedStyles[rounded]}
        ${className}
      `}
    />
  );
}



// interface SkeletonProps {
//   className?: string;
//   rounded?: "none" | "sm" | "md" | "lg" | "full";
// }

// export default function Skeleton({
//   className = "",
//   rounded = "md",
// }: SkeletonProps) {
//   const roundedStyles = {
//     none: "rounded-none",
//     sm: "rounded-sm",
//     md: "rounded-md",
//     lg: "rounded-lg",
//     full: "rounded-full",
//   };

//   return (
//     <div
//       aria-hidden="true"
//       className={`
//         animate-pulse
//         bg-slate-200
//         ${roundedStyles[rounded]}
//         ${className}
//       `}
//     />
//   );
// }