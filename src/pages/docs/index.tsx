import Doc1 from "shared/assets/images/docs/1.png";
import Doc2 from "shared/assets/images/docs/2.png";
import Doc3 from "shared/assets/images/docs/3.png";
import Doc4 from "shared/assets/images/docs/4.png";
import Doc5 from "shared/assets/images/docs/5.png";
import Doc6 from "shared/assets/images/docs/6.png";
import Doc7 from "shared/assets/images/docs/7.png";
import { DocImg } from "widgets/doc-img";

type DocType = Record<"url" | "src" | "alt", string>;

const docs: DocType[] = [
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc1,
    alt: "Doc1",
  },
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc2,
    alt: "Doc2",
  },
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc3,
    alt: "Doc3",
  },
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc4,
    alt: "Doc4",
  },
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc5,
    alt: "Doc5",
  },
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc6,
    alt: "Doc6",
  },
  {
    url: "https://www.sk-bas.ru/_files/ugd/484fbe_6c8a5985291b4d8997651daa5f84902c.pdf",
    src: Doc7,
    alt: "Doc7",
  },
];

export default function Docs() {
  return (
    <>
      <span className="text-[72px] font-light">Документы</span>
      <div className="h-4" />
      <div className="grid grid-cols-4 gap-[4svw]">
        {docs.map((el, index) => {
          return <DocImg key={index} url={el.url} src={el.src} alt={el.alt} />;
        })}
      </div>
      <div className="h-14" />
    </>
  );
}
