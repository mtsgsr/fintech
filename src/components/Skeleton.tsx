import styles from "./Skeleton.module.css";

interface SkeletonProps {
  height?: string | number;
  width?: string | number;
  borderRadius?: string;
  className?: string;
}

const Skeleton = ({
  height = 20,
  width = "100%",
  borderRadius,
  className,
}: SkeletonProps) => {
  return (
    <span
      aria-hidden="true"
      className={`${styles.skeleton}${className ? ` ${className}` : ""}`}
      style={{
        height: typeof height === "number" ? `${height}px` : height,
        width: typeof width === "number" ? `${width}px` : width,
        borderRadius,
      }}
    />
  );
};

export default Skeleton;
