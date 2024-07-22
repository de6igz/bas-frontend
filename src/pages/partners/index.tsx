import Img1 from "shared/assets/images/partners/1.png";
import Img10 from "shared/assets/images/partners/10.png";
import Img11 from "shared/assets/images/partners/11.png";
import Img12 from "shared/assets/images/partners/12.png";
import Img13 from "shared/assets/images/partners/13.png";
import Img14 from "shared/assets/images/partners/14.png";
import Img15 from "shared/assets/images/partners/15.png";
import Img16 from "shared/assets/images/partners/16.png";
import Img17 from "shared/assets/images/partners/17.png";
import Img18 from "shared/assets/images/partners/18.png";
import Img2 from "shared/assets/images/partners/2.png";
import Img3 from "shared/assets/images/partners/3.png";
import Img4 from "shared/assets/images/partners/4.png";
import Img5 from "shared/assets/images/partners/5.png";
import Img6 from "shared/assets/images/partners/6.png";
import Img7 from "shared/assets/images/partners/7.png";
import Img8 from "shared/assets/images/partners/8.png";
import Img9 from "shared/assets/images/partners/9.png";
import Video from "shared/assets/video/background.mp4";
import { BackgroundVideo } from "shared/ui/background-video";
import { PartnersCard } from "widgets/partners-card";

type Partner = {
  logo: string;
  info: string;
};

const partners: Partner[] = [
  {
    logo: Img1,
    info: "Интернет-магазин для оптовых покупок: более 850 000 электротехнических товаров, удобные способы оплаты и доставки. Кабель, светотехника, низковольтное и щитовое оборудование",
  },
  {
    logo: Img2,
    info: "AG-Technologies – крупнейший российский поставщик спецодежды и экипировки для профессионалов",
  },
  { logo: Img3, info: "Комплексный поставщик инженерных систем" },
  { logo: Img4, info: "КРУПНЕЙШИЙ МЕТАЛЛМАРКЕТ РОССИИ" },
  {
    logo: Img5,
    info: 'Компания «СИРИУС СПб» является прямым представителем по Санкт-Петербургу и Ленинградской области крупнейшего на сегодняшний день производителя спецодежды и средств индивидуальной защиты в России ГК "СИРИУС" с 1998 года, сегодня признана одним из лидеров российского рынка',
  },
  { logo: Img6, info: "Производство техники для контактной сварки" },
  {
    logo: Img7,
    info: "ООО «Строительные машины» занимается производством и реализацией механических и гидравлических станков для гибки, резки и правки арматурной стали, а так же продвижением и внедрением инновационных решений для разгрузки сыпучих материалов с помощью пневмотранспортного оборудования на строительном рынке России и СНГ",
  },
  {
    logo: Img8,
    info: "ООО «НЕВСКИЙ ТЕХНОЛОГ» – российская торгово-производственная компания, специализирующаяся на производстве и поставках металлоизделий для строительных и производственных нужд как крупным оптовым заказчикам, так и розничным покупателям",
  },
  {
    logo: Img9,
    info: "ООО «Титан-Монолит» предлагает широкий ассортимент товаров для железобетонного строительства: около 30 видов фиксаторов арматуры, а также расходные материалы и комплектующие для монолитных и общестроительных работ",
  },
  {
    logo: Img10,
    info: "Российский онлайн-гипермаркет товаров для дома, дачи, стройки и ремонта",
  },
  {
    logo: Img11,
    info: "Российская компания, специализирующаяся на розничной торговле строительными материалами",
  },
  {
    logo: Img12,
    info: "Поставщик строительных конструкций, осуществляет поставку и аренду опалубочного оборудования",
  },
  {
    logo: Img13,
    info: "Один из ведущих российских промышленно-строительных холдингов, работающих в сфере разработки, производства, внедрения и поставок комплексных технологических решений для строительства объектов промышленно-гражданского и специального назначения",
  },
  {
    logo: Img14,
    info: "Группа компаний «Базис» известна как оптовый поставщик строительных материалов по всей территории Российской Федерации и в некоторых странах СНГ",
  },
  { logo: Img15, info: "Поставщики крепежей" },
  { logo: Img16, info: "Компания по производству крепежных деталей" },
  {
    logo: Img17,
    info: "Комплексное снабжение строительных объектов, продажа оптом и в розницу, ремонт и аренда строительного оборудования и инструмента, доставка товара",
  },
  {
    logo: Img18,
    info: "Строительный холдинг Setl Group работает в Петербурге с 1994 года. Setl Group является одним из крупнейших финансово-промышленных объединений Северо-западного региона России",
  },
];

export default function Partners() {
  return (
    <>
      <BackgroundVideo src={Video} />
      <div className="h-10" />
      <div className="grid grid-cols-3 gap-10">
        {partners.map((partner, index) => (
          <PartnersCard key={index} logo={partner.logo} info={partner.info} />
        ))}
      </div>
      <div className="h-10" />
    </>
  );
}
