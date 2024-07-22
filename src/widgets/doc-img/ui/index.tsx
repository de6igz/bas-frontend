interface DocImgProps {
  url: string;
  src: string;
  alt: string;
}

export const DocImg: React.FC<DocImgProps> = ({ url, src, alt }) => {
  return (
    <a href={url}>
      <img
        className="outline outline-2 outline-bas-orange object-cover h-[50svh] w-[18svw]"
        src={src}
        alt={alt}
      />
    </a>
  );
};
