import React from "react";

import l1 from "../src/assets/Иллюстрация.png";
import l2 from "../src/assets/Иллюстрация2.png";
import iconMain from "../src/assets/Иконка.png";
import icon1 from "../src/assets/Иконка (1).png";
import icon2 from "../src/assets/Иконка (2).png";
import icon3 from "../src/assets/Иконка (3).png";
import icon4 from "../src/assets/Иконка (4).png";
import icon5 from "../src/assets/Иконка (5).png";
import jacket from "../src/assets/Куртка.png";
import bg1 from "../src/assets/фон.png";
import bg2 from "../src/assets/фон (1).png";
import tshirt from "../src/assets/Футболка.png";
import jeans from "../src/assets/Джинсы.png";
import vector5 from "../src/assets/Vector 5.png";
import vector6 from "../src/assets/Vector 6.png";
import iIcon from "../src/assets/icon.png";
import i1 from "../src/assets/i1.png";
import i2 from "../src/assets/i2.png";
import i3 from "../src/assets/icon3.png";
import p1 from "../src/assets/p1.png";
import p2 from "../src/assets/p2.png";
import p3 from "../src/assets/p3.png";
import p4 from "../src/assets/p4.png";
import p5 from "../src/assets/p5.png";
import g1 from "../src/assets/g1.png";
import g2 from "../src/assets/g2.png";
import g3 from "../src/assets/g3.png";
import o1 from "../src/assets/o1.png";
import o2 from "../src/assets/o2.png";
import o3 from "../src/assets/o3.png";
import o4 from "../src/assets/o4.png";
import img5 from "../src/assets/img5.png";
import u1 from "../src/assets/u1.png";
import u2 from "../src/assets/u2.png";
import u3 from "../src/assets/u3.png";
import u4 from "../src/assets/u4.png";
import rating from "../src/assets/рейтинг.png";
import emailIcon from "../src/assets/email.png";

export default function HowToBuy() {
  return (
    <div>
     
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] lg:h-[680px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex lg:flex-row items-center flex-col-reverse">
            <div className="text flex flex-col gap-[30px] lg:text-start text-center lg:items-start">
              <h1 className="lg:text-[50px] text-[28px] text-white font-bold">
                Доставка товаров из Великобритании в Россию
              </h1>
              <p className="text-white font-light lg:text-[18px] text-[16px]">
                Начните экономить до 80% на шопинге. Регистрируйтесь в OkeyPost,
                чтобы покупать со скидками в UK одежду, обувь, гаджеты известных
                брендов и безопасно отправлять вещи в Россию.
              </p>
              <button className="text-white lg:inline hidden font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
                Получить адрес в UK
              </button>
            </div>
            <img src={l1} alt="Illustration 1" />
          </div>
        </div>
      </section>

    
      <section>
        <div className="box3 max-w-[1500px] m-auto lg:px-[150px] px-[20px] py-[150px]">
          <div className="b1 flex flex-col gap-[50px] lg:text-start text-center items-center">
            <h1 className="text-[30px] font-bold">Насколько выгодно покупать?</h1>
            
            <div className="buttons w-full rounded-[16px] flex inset-shadow-xs shadow-md shadow-[#8A8A8A1A]">
              <button className="text-[25px] text-[#01CD7D] px-[10px] font-medium rounded-tl-lg rounded-bl-lg hover:bg-[#F2F6FC]">
                &lt;-
              </button>
              <button className="flex bg-[#F2F6FC] lg:px-[15px] px-[2px] items-center gap-[10px] w-full h-[100px]">
                <img src={iconMain} alt="" /> <p>Одежда</p>
              </button>
              <button className="flex hover:bg-[#F2F6FC] px-[10px] items-center gap-[10px] w-full h-[100px]">
                <img src={icon1} alt="" /> <p>Одежда</p>
              </button>
              <button className="lg:flex hidden hover:bg-[#F2F6FC] px-[10px] items-center gap-[10px] w-full h-[100px]">
                <img src={icon2} alt="" /> <p>Одежда</p>
              </button>
              <button className="lg:flex hidden hover:bg-[#F2F6FC] px-[15px] items-center gap-[10px] w-full h-[100px]">
                <img src={icon3} alt="" /> <p>Одежда</p>
              </button>
              <button className="lg:flex hidden hover:bg-[#F2F6FC] px-[10px] items-center gap-[10px] w-full h-[100px]">
                <img src={icon4} alt="" /> <p>Одежда</p>
              </button>
              <button className="lg:flex hidden hover:bg-[#F2F6FC] px-[15px] items-center gap-[10px] w-full h-[100px]">
                <img src={icon5} alt="" /> <p>Одежда</p>
              </button>
              <button className="text-[25px] text-[#01CD7D] lg:px-[10px] font-medium rounded-tr-lg rounded-br-lg hover:bg-[#F2F6FC]">
                -&gt;
              </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-[20px] items-center">
              <div className="v1 flex flex-col gap-[20px]">
                <p className="text-[20px] font-medium">
                  Columbia Barlow Pass 550 <br /> Turbodown Jacket
                </p>
                <div className="flag w-[300px] h-[120px] rounded-[16px] bg-[#F2F6FC] p-[30px] flex items-center gap-[20px]">
                  <img src={bg1} alt="" />
                  <div>
                    <p>Цена в России</p>
                    <p className="text-[20px] font-medium">7891,46₽</p>
                  </div>
                </div>
              </div>

              <img src={jacket} alt="Куртка" />

              <div className="v1 flex flex-col gap-[20px]">
                <p className="text-[20px] font-medium">
                  Доставка одежды из <br /> Великобритании от{" "}
                  <span className="text-[#01CD7D] font-bold"> £7.79 </span>
                </p>
                <div className="flag w-[300px] h-[120px] rounded-[16px] bg-[#F2F6FC] p-[30px] flex items-center gap-[20px]">
                  <img src={bg2} alt="" />
                  <div>
                    <p>Цена в России</p>
                    <p className="text-[20px] font-medium">7891,46₽</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:hidden">
              <p>Срок доставки примерно 10 дней</p>
              <p className="font-bold text-[20px]">
                Вы экономите до <span className="text-[#01CD7D]"> $119.56</span>
              </p>
            </div>

            <div className="lg:grid lg:grid-cols-3 gap-[100px] hidden items-center">
              <div className="flex gap-[20px] items-center">
                <img src={tshirt} alt="Футболка" />
                <img src={vector6} alt="" />
              </div>

              <div className="hidden lg:inline">
                <p>Срок доставки примерно 10 дней</p>
                <p className="font-bold text-[20px]">
                  Вы экономите до <span className="text-[#01CD7D]"> $119.56</span>
                </p>
              </div>

              <div className="flex gap-[20px] items-center pl-[80px]">
                <img src={vector5} alt="" />
                <img src={jeans} alt="Джинсы" />
              </div>
            </div>

            <br />
            <br />

            <div className="buttons w-full rounded-[16px] flex lg:flex-row flex-col inset-shadow-xs box-border shadow-md shadow-[#8A8A8A1A]">
              <button className="flex gap-[10px] items-center text-[14px] px-[50px] h-[180px] lg:border-r-gray-200 lg:border-r-solid lg:border-r-[1px] border-b-gray-200 border-b-solid border-b-[1px] rounded-bl-lg rounded-tl-lg hover:bg-[#F2F6FC]">
                <img src={iIcon} alt="" />{" "}
                <p className="font-medium">
                  Экономия <br /> до 70%
                </p>
              </button>
              <button className="flex gap-[10px] items-center text-[14px] px-[50px] h-[180px] lg:border-r-gray-200 lg:border-r-solid lg:border-r-[1px] border-b-gray-200 border-b-solid border-b-[1px] bg-[#F2F6FC]">
                <img src={i1} alt="" />{" "}
                <p className="font-medium">
                  Только подлинная <br /> продукция
                </p>
              </button>
              <button className="flex gap-[10px] items-center text-[14px] px-[50px] h-[180px] lg:border-r-gray-200 lg:border-r-solid lg:border-r-[1px] border-b-gray-200 border-b-solid border-b-[1px] hover:bg-[#F2F6FC]">
                <img src={i2} alt="" />{" "}
                <p className="font-medium">
                  Оперативная <br /> доставка
                </p>
              </button>
              <button className="flex gap-[10px] items-center text-[14px] px-[50px] h-[180px] rounded-bl-lg rounded-tl-lg hover:bg-[#F2F6FC]">
                <img src={i3} alt="" />{" "}
                <p className="font-medium">
                  Огромный <br /> выбор товаров
                </p>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] gap-[50px] lg:h-[540px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex lg:flex-row items-center flex-col-reverse">
            <img src={l2} alt="" />
            <div className="text flex flex-col gap-[30px] lg:text-start text-center lg:items-start">
              <h1 className="lg:text-[30px] text-[28px] text-white font-bold">
                Поручите нашим мастерам шопинга оформить заказы в английских
                магазинах и освободите время для более важных дел.
              </h1>
              <p className="text-white font-light text-[18px]">
                Такой способ покупки также подойдёт, если магазин принимает только
                английские карты.
              </p>
              <button className="text-white lg:inline hidden font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
                Попробовать
              </button>
            </div>
          </div>
        </div>
      </section>

  
      <section>
        <div className="box5 max-w-[1500px] m-auto lg:px-[80px] flex flex-col gap-[30px] px-[20px] py-[100px]">
          <h1 className="text-[30px] font-bold">
            OkeyPost удобная и быстрая доставка <br /> посылок из Великобритании
          </h1>
          <p className="font-light lg:w-[60%]">
            Рассчитайте стоимость доставки из Англии к вам домой. Мы получим
            ваши посылки на складе, при необходимости объединим несколько
            доставок в одну и отправим их к вам надежно упакованными.
          </p>
          <div className="buttons w-full grid lg:grid-cols-5 grid-cols-1 gap-[30px] rounded-[16px] p-[20px] pt-[40px] lg:h-[250px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
            <div className="b1 flex flex-col gap-[20px]">
              <label htmlFor="country" className="text-[14px] font-medium">
                Страна:
              </label>
              <div className="flex items-center border-b-[1px]">
                <img src={p2} alt="" />
                <input
                  id="country"
                  name="country"
                  className="text-gray-500 p-[5px] bg-transparent outline-none"
                  placeholder="Россия"
                />
              </div>
              <button className="text-white lg:inline hidden font-medium rounded-[36px] px-[10px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
                Рассчитать
              </button>
            </div>
            <div className="b2 flex flex-col gap-[20px]">
              <label htmlFor="city" className="text-[14px] font-medium">
                Город:
              </label>
              <div className="flex items-center border-b-[1px]">
                <img src={p4} alt="" />
                <input
                  id="city"
                  name="city"
                  className="text-gray-500 p-[5px] bg-transparent outline-none"
                  placeholder="Москва"
                />
              </div>
            </div>
            <div className="b3 flex flex-col gap-[20px]">
              <label htmlFor="zip" className="text-[14px] font-medium">
                Индекс:
              </label>
              <div className="flex items-center border-b-[1px]">
                <img src={p1} alt="" />
                <input
                  id="zip"
                  name="zip"
                  className="text-gray-500 p-[5px] bg-transparent outline-none"
                  placeholder="Введите индекс"
                />
              </div>
            </div>
            <div className="b4 flex flex-col gap-[20px]">
              <label htmlFor="weight" className="text-[14px] font-medium">
                Вес посылки:
              </label>
              <div className="flex items-center border-b-[1px]">
                <img src={p5} alt="" />
                <input
                  id="weight"
                  name="weight"
                  className="text-gray-500 p-[5px] bg-transparent outline-none"
                  placeholder="0.5"
                />
              </div>
            </div>
            <div className="b5 flex flex-col gap-[20px]">
              <label htmlFor="services" className="text-[14px] font-medium">
                Дополнительные услуги:
              </label>
              <div className="flex items-center border-b-[1px]">
                <img src={p3} alt="" />
                <input
                  id="services"
                  name="services"
                  className="text-gray-500 p-[5px] bg-transparent outline-none"
                  placeholder="Выберите услуги"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="box5 max-w-[1500px] m-auto lg:px-[150px] flex flex-col gap-[30px] px-[20px] py-[100px]">
          <h1 className="text-[30px] font-bold">Варианты доставки: </h1>

          <div className="buttons w-full items-center grid lg:grid-cols-11 grid-cols-4 gap-[30px] rounded-[16px] p-[20px] lg:h-[104px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
            <button className="b1 border-r-[1px] lg:col-span-4 col-span-3 border-r-solid border-r-gray-200 flex items-center gap-[20px]">
              <img src={g1} alt="" />
              <p className="font-medium text-[18px]">Почта России</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Сроки:</p>
              <p className="font-medium">10-14 дней</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Стоимость доставки:</p>
              <p className="font-medium">от £27.00 ⚪</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Итого:</p>
              <p className="font-medium">£27.00</p>
            </button>
            <button className="b1 items-center flex flex-col">
              <select name="option1" id="option1" className="text-[#01CD7D]"></select>
            </button>
          </div>

          <div className="buttons w-full items-center grid lg:grid-cols-11 grid-cols-4 gap-[30px] rounded-[16px] p-[20px] lg:h-[104px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
            <button className="b1 border-r-[1px] lg:col-span-4 col-span-3 border-r-solid border-r-gray-200 flex items-center gap-[20px]">
              <img src={g3} alt="" />
              <p className="font-medium text-[18px]">Почта России</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Сроки:</p>
              <p className="font-medium">10-14 дней</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Стоимость доставки:</p>
              <p className="font-medium">от £27.00 ⚪</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Итого:</p>
              <p className="font-medium">£27.00</p>
            </button>
            <button className="b1 items-center flex flex-col">
              <select name="option2" id="option2" className="text-[#01CD7D]"></select>
            </button>
          </div>

          <div className="buttons w-full items-center grid lg:grid-cols-11 grid-cols-4 gap-[30px] rounded-[16px] p-[20px] lg:h-[104px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
            <button className="b1 border-r-[1px] lg:col-span-4 col-span-3 border-r-solid border-r-gray-200 flex items-center gap-[20px]">
              <img src={g2} alt="" />
              <p className="font-medium text-[18px]">Почта России</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Сроки:</p>
              <p className="font-medium">10-14 дней</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Стоимость доставки:</p>
              <p className="font-medium">от £27.00 ⚪</p>
            </button>
            <button className="b1 items-start border-r-[1px] col-span-2 border-r-solid border-r-gray-200 lg:flex hidden flex-col">
              <p className="text-[14px] font-light">Итого:</p>
              <p className="font-medium">£27.00</p>
            </button>
            <button className="b1 items-center flex flex-col">
              <select name="option3" id="option3" className="text-[#01CD7D]"></select>
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="box5 max-w-[1500px] m-auto lg:px-[150px] flex flex-col gap-[30px] px-[20px] lg:items-start items-center py-[100px]">
          <h1 className="text-[30px] font-bold lg:text-start text-center">
            4 простых шага для ваших <br /> покупок в Великобритании
          </h1>
          <div className="grid grid-cols-1 pl-[40px] lg:grid-cols-4 gap-[10px] lg:items-end">
            <img src={o1} alt="" />
            <img src={o2} alt="" />
            <img src={o3} alt="" />
            <img src={o4} alt="" />
          </div>
          <div className="flex flex-col lg:items-start gap-[20px]">
            <p className="text-[20px] font-light">
              Не хотите разбираться самостоятельно, наши мастера шопинга с радостью <br />{" "}
              купят все товары за вас.
            </p>
            <button className="text-white font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
              Быстрая покупка
            </button>
          </div>
        </div>
      </section>

    
      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] gap-[50px] lg:h-[540px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex lg:flex-row items-center flex-col-reverse">
            <img src={img5} alt="" />
            <div className="text flex flex-col gap-[30px] lg:text-start text-center lg:items-start">
              <h1 className="lg:text-[35px] text-[28px] text-white font-bold">
                Виртуальный тур по нашему складу в реальном времени
              </h1>
              <p className="text-white font-light text-[18px]">
                Такой способ покупки также подойдёт, если магазин принимает только
                английские карты.
              </p>
              <button className="text-white lg:inline hidden font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
                Попробовать
              </button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="box5 max-w-[1500px] m-auto lg:px-[80px] flex flex-col gap-[30px] px-[20px] py-[100px]">
          <h1 className="text-[30px] font-bold">
            120 000 довольных клиентов в России <br /> уже сделали свой выбор
          </h1>
          <p className="text-[20px] font-light">
            За последний год десятки тысяч наших клиентов заказали <br /> товары из
            Англии и оставили 19 633 отзыва
          </p>
          <div className="flex lg:flex-row flex-col gap-[20px]">
            <div className="buttons w-full items-start p-[40px] flex flex-col gap-[10px] rounded-[16px] lg:h-[250px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={g1} alt="" />
              <p className="font-medium">Больше не значит дороже</p>
              <p className="font-light">
                С ростом веса посылки цена за каждые 0.5 кг уменьшается в прогрессии.
              </p>
            </div>
            <div className="buttons w-full items-start p-[40px] flex flex-col gap-[10px] rounded-[16px] lg:h-[250px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={g2} alt="" />
              <p className="font-medium">Больше не значит дороже</p>
              <p className="font-light">
                С ростом веса посылки цена за каждые 0.5 кг уменьшается в прогрессии.
              </p>
            </div>
            <div className="buttons w-full items-start p-[40px] flex flex-col gap-[10px] rounded-[16px] lg:h-[250px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={g3} alt="" />
              <p className="font-medium">Больше не значит дороже</p>
              <p className="font-light">
                С ростом веса посылки цена за каждые 0.5 кг уменьшается в прогрессии.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      <section>
        <div className="box5 max-w-[1500px] m-auto lg:px-[80px] flex flex-col gap-[30px] px-[20px] py-[100px]">
          <h1 className="text-[30px] font-bold">
            120 000 довольных клиентов в России <br /> уже сделали свой выбор
          </h1>
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-[20px]">
            <div className="buttons w-full items-start p-[20px] flex lg:flex-row flex-col rounded-[16px] gap-[20px] lg:h-[280px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={u1} alt="" />
              <div className="text flex flex-col gap-[10px] items-start">
                <p className="font-bold">NIKOLAY S</p>
                <img src={rating} alt="Рейтинг" />
                <p className="font-light">
                  Огонь, как всегда! Отдельное спасибо за доп.упаковку, часики от
                  Apple пришли в простом бумажном пакете{" "}
                </p>
                <p className="font-medium">
                  Дата: <span className="font-light">16 Ноября 2021</span>
                </p>
              </div>
            </div>

            <div className="buttons w-full items-start p-[20px] flex lg:flex-row flex-col rounded-[16px] gap-[20px] lg:h-[280px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={u2} alt="" />
              <div className="text flex flex-col gap-[10px] items-start">
                <p className="font-bold">NIKOLAY S</p>
                <img src={rating} alt="Рейтинг" />
                <p className="font-light">
                  Огонь, как всегда! Отдельное спасибо за доп.упаковку, часики от
                  Apple пришли в простом бумажном пакете{" "}
                </p>
                <p className="font-medium">
                  Дата: <span className="font-light">16 Ноября 2021</span>
                </p>
              </div>
            </div>

            <div className="buttons w-full items-start lg:flex-row flex-col p-[20px] flex rounded-[16px] gap-[20px] lg:h-[280px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={u3} alt="" />
              <div className="text flex flex-col gap-[10px] items-start">
                <p className="font-bold">NIKOLAY S</p>
                <img src={rating} alt="Рейтинг" />
                <p className="font-light">
                  Огонь, как всегда! Отдельное спасибо за доп.упаковку, часики от
                  Apple пришли в простом бумажном пакете{" "}
                </p>
                <p className="font-medium">
                  Дата: <span className="font-light">16 Ноября 2021</span>
                </p>
              </div>
            </div>

            <div className="buttons w-full items-start lg:flex-row flex-col p-[20px] flex rounded-[16px] gap-[20px] lg:h-[280px] inset-shadow-xs shadow-xl shadow-[#8A8A8A1A]">
              <img src={u4} alt="" />
              <div className="text flex flex-col gap-[10px] items-start">
                <p className="font-bold">NIKOLAY S</p>
                <img src={rating} alt="Рейтинг" />
                <p className="font-light">
                  Огонь, как всегда! Отдельное спасибо за доп.упаковку, часики от
                  Apple пришли в простом бумажном пакете{" "}
                </p>
                <p className="font-medium">
                  Дата: <span className="font-light">16 Ноября 2021</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section>
        <div className="box5 max-w-[1500px] m-auto lg:px-[80px] flex flex-col lg:items-start lg:text-start text-center items-center gap-[30px] px-[20px] py-[80px]">
          <h1 className="text-[30px] font-bold">
            Ваш личный адрес в Великобритании для покупок
          </h1>
          <p className="font-light">
            С нами вы получаете целых два адреса в UK! У нас есть два склада для
            приема посылок – в Лондоне и Манчестере. Указывайте в магазине тот из
            них, отправка на который обойдется дешевле (или покупка будет без
            налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и
            обувь, а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы
            всегда получаете максимальную выгоду!
          </p>
          <p className="font-light">
            С нами вы получаете целых два адреса в UK! У нас есть два склада для
            приема посылок – в Лондоне и Манчестере. Указывайте в магазине тот из
            них, отправка на который обойдется дешевле (или покупка будет без
            налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и
            обувь, а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы
            всегда получаете максимальную выгоду!
          </p>
          <p className="font-light">
            С нами вы получаете целых два адреса в UK! У нас есть два склада для
            приема посылок – в Лондоне и Манчестере. Указывайте в магазине тот из
            них, отправка на который обойдется дешевле (или покупка будет без
            налогов). Чаще всего в Лондоне наши клиенты заказывают одежду и
            обувь, а в Манчестер идут гаджеты и всё остальное. С OkeyPost вы
            всегда получаете максимальную выгоду!
          </p>
        </div>
      </section>

      <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] gap-[50px] lg:items-start items-center lg:text-start text-center lg:h-[250px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex lg:flex-row flex-col">
            <h1 className="text-[20px] text-white w-[50%] lg:text-[30px] font-bold">
              Подпишитесь и будьте в курсе всех скидок и акций магазинов
              Великобритании!
            </h1>
            <div className="border-b-solid border-b-[1px] border-b-white">
              <label htmlFor="user-email" className="text-white flex gap-[10px] font-light">
                <img src={emailIcon} alt="" />
                Введите ваш email
              </label>
              <input id="user-email" type="email" className="outline-none bg-transparent text-white" />
            </div>
            <button className="text-white font-medium rounded-[36px] px-[40px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
              Подписаться
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}