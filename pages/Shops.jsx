import whatsappImg from "../src/assets/Ватсап.png";
import viberImg from "../src/assets/Вайбер.png";
import chatImg from "../src/assets/Ватсап.png"; 

export default function Shops() {
  const shopsData = [
    { id: 1, name: "Primark (Форма заказа)", logo: "PRIMARK", textColor: "text-[#00A1C1] text-2xl font-bold" },
    { id: 2, name: "H&M", logo: "H&M", textColor: "text-[#E31B23] font-serif italic font-black text-3xl" },
    { id: 3, name: "Mangooutlet", logo: "MANGO OUTLET", textColor: "text-black tracking-widest text-sm font-semibold" },
    { id: 4, name: "Next", logo: "next", textColor: "text-black lowercase font-light text-2xl" },
    { id: 5, name: "Sportdirect", logo: "SPORTS DIRECT.COM", textColor: "text-[#003366] font-extrabold italic text-sm" },
    { id: 6, name: "Clothing at Tesco", logo: "F&F", textColor: "text-black font-serif border-b-2 border-t-2 border-black px-3 py-0.5 text-xl font-bold" },
    { id: 7, name: "George at ASDA", logo: "ASDA George.", textColor: "text-[#78BE20] font-bold text-xl" },
    { id: 8, name: "Accessorize", logo: "Accessorize", textColor: "text-[#D6005D] font-serif italic text-xl" },
    { id: 9, name: "Adidas UK", logo: "adidas", textColor: "text-black font-black text-2xl tracking-tighter" },
    { id: 10, name: "Amazon", logo: "amazon", textColor: "text-black font-bold text-2xl" },
    { id: 11, name: "ASOS", logo: "asos", textColor: "text-black font-black tracking-tighter text-2xl" },
    { id: 12, name: "Boohoo", logo: "boohoo", textColor: "text-black tracking-widest font-light text-xl" },
    { id: 13, name: "Crocs", logo: "crocs™", textColor: "text-[#78BE20] font-bold text-2xl" },
    { id: 14, name: "Ebay", logo: "ebay", textColor: "text-[#0064D2] font-bold text-2xl" },
    { id: 15, name: "Matalan", logo: "MATALAN", textColor: "text-[#E31B23] font-light tracking-widest text-lg" },
    { id: 16, name: "Mothercare", logo: "mothercare", textColor: "text-[#003366] font-semibold text-xl" },
    { id: 17, name: "New Look", logo: "NEW LOOK", textColor: "text-black font-light tracking-widest text-base" },
    { id: 18, name: "Puma", logo: "PUMA®", textColor: "text-black font-black uppercase italic text-2xl" },
    { id: 19, name: "Timberland", logo: "Timberland 🌳", textColor: "text-black font-bold text-lg" },
    { id: 20, name: "Showroomprive", logo: "showroomprive.com", textColor: "text-black text-sm font-light" },
    { id: 21, name: "Brand Alley", logo: "BrandAlley", textColor: "text-black font-light text-xl" },
    { id: 22, name: "M&S", logo: "M&S", textColor: "text-black font-serif text-2xl font-bold" },
    { id: 23, name: "Clarks", logo: "Clarks.", textColor: "text-[#004B49] font-serif italic font-bold text-2xl" },
    { id: 24, name: "Zara", logo: "ZARA", textColor: "text-black font-serif tracking-[0.2em] font-bold text-2xl" },
    { id: 25, name: "Mango", logo: "MANGO", textColor: "text-black tracking-[0.3em] font-medium text-xl" },
    { id: 26, name: "Zulily", logo: "zulily", textColor: "text-[#A84499] font-serif italic text-3xl" },
    { id: 27, name: "Panachekids", logo: "♡ Panache Kids", textColor: "text-gray-700 font-light text-base" },
    { id: 28, name: "Betterware", logo: "Betterware®", textColor: "text-[#00A1C1] font-semibold text-lg" },
    { id: 29, name: "Tucci Store", logo: "TUCCI", textColor: "text-black font-serif font-semibold tracking-wider text-2xl" },
    { id: 30, name: "Mini Mode", logo: "MINIMODE", textColor: "text-gray-800 text-sm tracking-widest font-medium" }
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 font-sans flex flex-col gap-12">
      
      {/* Шапка */}
      <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[40px] flex flex-col items-start text-start gap-1">
        <p className="font-light text-white text-xs opacity-80">Главная / Магазины</p>
        <h1 className="text-[32px] font-bold text-white">Популярные магазины</h1>
      </div>

      {/* Сетка карточек */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {shopsData.map((shop) => (
          <div 
            key={shop.id} 
            className="h-36 bg-white border border-gray-100 rounded-2xl shadow-sm p-3 flex flex-col justify-between items-center text-center transition-all duration-200 hover:shadow-md hover:-translate-y-1 cursor-pointer relative"
          >
            {/* Логотип по центру */}
            <div className="flex-1 flex items-center justify-center w-full">
              <span className={`select-none leading-tight ${shop.textColor}`}>
                {shop.logo}
              </span>
            </div>
            
            {/* Название магазина внизу карточки */}
            <span className="text-[11px] text-gray-500 font-medium truncate w-full pt-1 border-t border-gray-50">
              {shop.name}
            </span>
          </div>
        ))}
      </div>

      {/* Пагинация */}
      <div className="flex justify-center items-center space-x-2 my-4">
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 text-sm hover:bg-gray-50">‹</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-indigo-600 bg-indigo-50 font-medium text-xs">1</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 text-xs hover:bg-gray-50">2</button>
        <span className="text-gray-300 text-xs px-0.5">...</span>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 text-xs hover:bg-gray-50">23</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 text-xs hover:bg-gray-50">24</button>
        <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 text-sm hover:bg-gray-50">›</button>
      </div>

      {/* Баннер соцсетей */}
      <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[40px] flex lg:flex-row flex-col justify-between lg:items-center text-center lg:text-start gap-6 items-center">
        <h2 className="text-white font-bold lg:text-[26px] text-[20px]">
          Остались вопросы? Спросите нас в соцсетях!
        </h2>
        
        {/* Иконки соцсетей крупного размера */}
        <div className="flex gap-4 items-center">
          <a href="#" className="hover:scale-110 transition-transform duration-200">
            <img src={whatsappImg} alt="WhatsApp" className="w-12 h-12 md:w-14 md:h-14 object-contain" />
          </a>
          <a href="#" className="hover:scale-110 transition-transform duration-200">
            <img src={viberImg} alt="Viber" className="w-12 h-12 md:w-14 md:h-14 object-contain" />
          </a>
          <a href="#" className="hover:scale-110 transition-transform duration-200">
            <img src={chatImg} alt="Chat" className="w-12 h-12 md:w-14 md:h-14 object-contain" />
          </a>
        </div>
      </div>
      
    </main>
  );
}