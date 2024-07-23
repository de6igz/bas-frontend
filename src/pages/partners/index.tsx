import { partnersStore } from "entities/partners/model";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import Video from "shared/assets/video/background.mp4";
import { BackgroundVideo } from "shared/ui/background-video";
import { Loading } from "shared/ui/loading";
import { PartnersCard } from "widgets/partners-card";

const Partners = observer(() => {
  useEffect(() => {
    partnersStore.getPartners();
  }, []);

  return (
    <div className="flex flex-col">
      <BackgroundVideo src={Video} />
      <div className="h-10" />
      {partnersStore.loading ? (
        <Loading className="size-[70px] self-center" />
      ) : (
        <div className="grid grid-cols-3 max-md:grid-cols-1 gap-10">
          {partnersStore.partners.map((partner, index) => (
            <PartnersCard
              key={index}
              logo={partner.url}
              info={partner.description}
            />
          ))}
        </div>
      )}
      <div className="h-10" />
    </div>
  );
});

export default Partners;
