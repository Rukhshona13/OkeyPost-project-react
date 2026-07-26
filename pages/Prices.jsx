
import m1 from "../src/assets/m1.png";
import m2 from "../src/assets/m2.png";
import m4 from "../src/assets/m4.png";
import m5 from "../src/assets/m5.png";
import m6 from "../src/assets/m6.png";
import m8 from "../src/assets/m8.png";
import whatsappImg from "../src/assets/Ватсап.png";
import viberImg from "../src/assets/Вайбер.png";


const salesData = [
  {
    id: 1,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m1,
  },
  {
    id: 2,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m2,
  },
  {
    id: 3,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m4,
  },
  {
    id: 4,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m5,
  },
  {
    id: 5,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m6,
  },
  {
    id: 6,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m8,
  },
  {
    id: 7,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m8,
  },
  {
    id: 8,
    title: "Abercrombie & Fitch",
    priceText: "цены от £7.99 (3365₽) в разделе:",
    mensCategory: "CLEARANCE",
    womensCategory: "CLEARANCE",
    operatorText: "Только выкуп с оператором →",
    img: m5,
  },
];

export default function Prices() {
  return (
    <div className="w-full">
  
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] lg:h-[380px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex flex-col lg:items-start lg:text-start text-center gap-[25px] items-center">
            <p className="font-light text-white">Главная / Распродажи</p>
            <h1 className="lg:text-[35px] text-[28px] font-bold text-white">
              Распродажи
            </h1>
            <h2 className="lg:text-[24px] text-[20px] font-bold text-white">
              ранний доступ к распродажам в магазинах
            </h2>
            <button className="text-white font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
              Получить адрес в UK
            </button>
          </div>
        </div>
      </section>

      
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[80px] my-[80px] px-[20px] flex flex-col gap-[60px] lg:items-start">
          <div className="flex flex-col gap-[10px] lg:items-start lg:text-start text-center items-center">
            <h1 className="text-[30px] font-bold">
              Black Friday Early Access <br className="hidden lg:block" />
              ранний доступ к распродажам в магазинах Великобритании!
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[20px] w-full">
            {salesData.map((item) => (
              <div
                key={item.id}
                className="b1 flex lg:flex-row flex-col gap-[20px] p-[20px] rounded-[16px] shadow-sm hover:shadow-md transition-shadow"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-[160px] h-[160px] object-cover rounded-lg m-auto lg:m-0"
                />
                <div className="text flex flex-col gap-[10px] items-center lg:items-start text-center lg:text-start">
                  <p className="font-bold text-[18px]">{item.title}</p>
                  <p className="text-gray-600">{item.priceText}</p>
                  <p className="font-light">
                    мужские вещи:{" "}
                    <span className="text-[#01CD7D] font-medium">
                      {item.mensCategory}
                    </span>
                  </p>
                  <p className="font-light">
                    женские вещи:{" "}
                    <span className="text-[#01CD7D] font-medium">
                      {item.womensCategory}
                    </span>
                  </p>
                  <br />
                  <a
                    href="#"
                    className="text-[#01CD7D] font-medium hover:underline cursor-pointer"
                  >
                    {item.operatorText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] lg:h-[180px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex lg:flex-row flex-col justify-between lg:items-center lg:text-start text-center gap-[25px] items-center">
            <h1 className="text-white font-bold lg:text-[30px] text-[22px]">
              Остались вопросы? Спросите нас в соцсетях!
            </h1>
            <div className="flex gap-[10px] items-center">
              <img src={whatsappImg} alt="WhatsApp" />
              <img src={viberImg} alt="Viber" />
              <img src={whatsappImg} alt="WhatsApp" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}