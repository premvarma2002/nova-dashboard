import { Compass } from "lucide-react";

export function PromoCard() {
  return (
    <div 
      className="flex flex-col items-center gap-2 px-[30px] py-[23px] rounded-xl bg-gradient-to-b from-brand-primary-400/90 to-brand-primary-400 relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.40) 100%), linear-gradient(0deg, #A280FF 0%, #A280FF 100%)`,
        backgroundBlendMode: 'normal, plus-darker',
      }}
    >
      <div className="flex items-center justify-center gap-1">
        <div className="flex items-center justify-center w-6 h-6">
          <Compass className="w-6 h-6 text-white" fill="white" fillOpacity={0.4} />
        </div>
        <h3 className="text-[15px] font-bold leading-6 tracking-[-0.15px] text-white text-center">
          How to use ?
        </h3>
      </div>
      <p className="text-xs font-medium leading-3 tracking-[-0.12px] text-white text-center">
        Learn how to navigate and utilize our platform with ease.
      </p>
    </div>
  );
}
