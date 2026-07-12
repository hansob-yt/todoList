import { Clock5, UserRoundPlus, Users } from "lucide-react";

export default function TaskCard() {
  return (
    <div className="relative rounded-2xl flex flex-col-reverse gap-3 cursor-default transition-all duration-300 overflow-hidden bg-white hover:-translate-y-0.5 hover:shadow-[0_4px_8px_0_#0000000D] shadow-[0_1px_2px_0_#0000000D]">
      <div dir="rtl" className="relative group">
        {/* contents */}
        <div className="px-6 pt-2">
          <div className="flex flex-row gap-1 justify-center font-bold pb-4">
            <p className="">واحد </p>
            {/* todo: add the name of the school branch using jsx*/}
            <span>دانشگران</span>
          </div>
          <div className="flex justify-between text-[#6B7280] pb-4 content-center">
            <div className="flex gap-2 items-center">
              <Users width={16} height={16} />
              <p className="text-xs">تعداد کل کارکنان/دانش آموزان</p>
            </div>
            <span>220</span>
          </div>
          <div className="flex justify-between text-[#22C55E] pb-4">
            <div className="flex gap-2">
              <UserRoundPlus width={16} height={16} />
              <p className="text-xs">تعداد افراد تایید شده</p>
            </div>
            <span>220</span>
          </div>
          <div className="flex justify-between text-[#E67E22] pb-4">
            <div className="flex gap-2">
              <Clock5 width={16} height={16} />
              <p className="text-xs">تعداد افراد در صف انتظار</p>
            </div>
            <span>220</span>
            {/* todo: add the values using jsx*/}
          </div>
        </div>
      </div>
    </div>
  );
}
