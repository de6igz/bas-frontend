interface PartnersCardProps {
  logo: string;
  info: string;
}

export const PartnersCard: React.FC<PartnersCardProps> = ({ logo, info }) => {
  return (
    <div className="bg-bas-white outline outline-8 outline-bas-orange border-4 border-bas-white rounded-lg p-4">
      <img className="max-h-32" src={logo} alt={logo} loading="lazy" />
      <div className="h-4" />
      <span className="font-medium text-[14px]">{info}</span>
    </div>
  );
};
