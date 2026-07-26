import React from "react";

// Импорт всех картинок из папки assets
import step01Img from "../src/assets/01 1.png";
import step02Img from "../src/assets/02 1.png";
import step03Img from "../src/assets/03 1.png";
import step04Img from "../src/assets/04 1.png";
import step05Img from "../src/assets/05 1.png";
import whatsappImg from "../src/assets/Ватсап.png";
import viberImg from "../src/assets/Вайбер.png";

// Данные для шагов покупки в виде массива объектов
const stepsData = [
  {
    id: 1,
    number: "01",
    img: step01Img,
    title: "Получаем адрес для покупок \nв магазинах Великобритании",
    description:
      "Okeypost поможет притвориться американцем и не переплачивать. Для этого нужно зарегистрироваться в нашем сервисе. После регистрации вам станут доступны два адреса в Англии, которые вы сможете указывать при оформлении заказов в интернет-магазинах.",
  },
  {
    id: 2,
    number: "02",
    img: step02Img,
    title: "Ищем нужные товары \nв английских магазинах",
    description:
      "Выбирайте любые товары в магазинах Великобритании. Вы можете делать покупки самостоятельно или воспользоваться нашей услугой «Покупка по ссылке».",
  },
  {
    id: 3,
    number: "03",
    img: step03Img,
    title: "Отправляем покупки \nна наш склад в Англии",
    description:
      "Указывайте полученный адрес при оформлении заказа. Как только товар поступит на наш склад, мы уведомим вас и сделаем фотографии посылки.",
  },
  {
    id: 4,
    number: "04",
    img: step04Img,
    title: "Объединяем посылки \nи экономим на доставке",
    description:
      "Мы можем объединить несколько ваших покупок в одну посылку, удалить лишнюю упаковку, чтобы снизить вес и стоимость отправки.",
  },
  {
    id: 5,
    number: "05",
    img: step05Img,
    title: "Получаем посылку \nу себя дома",
    description:
      "Выберите удобный способ доставки и отслеживайте перемещение посылки по трек-номеру прямо до вашей двери.",
  },
];

export default function Sales() {
  return (
    <div className="w-full">
      
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] lg:h-[380px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex flex-col lg:items-start lg:text-start text-center gap-[25px] items-center">
            <p className="font-light text-white">Главная / Как покупать</p>
            <h1 className="lg:text-[35px] text-[28px] font-bold text-white">
              Научим покупать в Великобритании!
            </h1>
            <h2 className="lg:text-[24px] text-[20px] font-bold text-white">
              и экономить до 70%
            </h2>
            <button className="text-white font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
              Получить адрес в UK
            </button>
          </div>
        </div>
      </section>

     
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[150px] my-[80px] px-[20px] flex flex-col gap-[60px] lg:items-start">
          <div className="flex flex-col gap-[10px] lg:items-start lg:text-start text-center items-center">
            <h1 className="text-[30px] font-bold">
              Покупать в Великобритании очень просто
            </h1>
            <p className="font-light lg:w-[55%]">
              Английские магазины не доставляют в Россию, но это не проблема. С
              OkeyPost можно покупать по лучшим ценам и экономить на доставке.
              Мы получим ваши посылки, надежно упакуем и отправим их к вам
              домой.
            </p>
          </div>

         
          {stepsData.map((step) => (
            <div
              key={step.id}
              className="b1 flex lg:flex-row flex-col gap-[60px] lg:items-start lg:text-start"
            >
              <img src={step.img} alt={`Шаг ${step.number}`} />
              <div className="text flex flex-col gap-[15px]">
                <div className="flex gap-[20px] items-center">
                  <div className="pr-[30px] border-r-gray-300 border-r-[1px]">
                    <h1 className="text-[#01CD7D] text-[80px] font-medium leading-none">
                      {step.number}
                    </h1>
                  </div>
                  <div>
                    <p className="font-medium whitespace-pre-line text-[18px]">
                      {step.title}
                    </p>
                  </div>
                </div>
                <p className="font-light">{step.description}</p>
              </div>
            </div>
          ))}

          <button className="text-white font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
            Получить адрес в UK
          </button>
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