import { docsStore } from "entities/docs/model";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";
import { Loading } from "shared/ui/loading";
import { DocImg } from "widgets/doc-img";

const Docs = observer(() => {
  useEffect(() => {
    docsStore.getDocs();
  }, []);

  return (
    <div className="flex flex-col">
      <span className="text-[72px] max-md:text-[40px] font-light">
        Документы
      </span>
      <div className="h-4" />
      {docsStore.loading ? (
        <Loading className="size-[70px] self-center" color="#16202a" />
      ) : (
        <div className="grid grid-cols-4 max-md:grid-cols-1 gap-[4svw]">
          {docsStore.docs.map((el, index) => {
            return (
              <DocImg
                key={index}
                url={el.document_url}
                src={el.preview_url}
                alt={index.toString()}
              />
            );
          })}
        </div>
      )}

      <div className="h-14" />
    </div>
  );
});

export default Docs;
