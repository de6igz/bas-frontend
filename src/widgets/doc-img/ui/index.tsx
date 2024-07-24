interface DocImgProps {
  url: string;
  src: string;
  alt: string;
}

export const DocImg: React.FC<DocImgProps> = ({ url, src, alt }) => {
  return (
    <a href={url}>
      <img
        className="outline outline-2 outline-bas-orange object-cover min-w-[17svw] aspect-[200/300]"
        src={src}
        alt={alt}
        loading="lazy"
      />
    </a>
  );
};
