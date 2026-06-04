import { FC } from "react";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
}

const LazyImage: FC<LazyImageProps> = ({
  wrapperClassName,
  src,
  alt,
  className,
}) => {
  return (
    <div className={wrapperClassName}>
      <img
        src={src}
        alt={alt}
        className={className}
      />
    </div>
  );
};

export default LazyImage;
