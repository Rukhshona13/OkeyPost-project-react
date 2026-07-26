import React, { useState } from "react";
import whatsappImg from "../src/assets/Ватсап.png";
import viberImg from "../src/assets/Вайбер.png";
import chatImg from "../src/assets/Ватсап.png";

export default function Help() {
  const [query, setQuery] = useState("");
  // Сохраняем активный элемент как "sectionIndex-itemIndex" (например, "0-2")
  const [openKey, setOpenKey] = useState(null);

  // Все секции и вопросы с двух скриншотов
  const faqSections = [
    {
      title: "Виртуальный адрес в Великобритании",
      items: [
        { id: "v1", question: "Что делать, если Вы забыли внести трек номер на сайт, а заказ уже пришел?", answer: "Информация об ответе..." },
        { id: "v2", question: "Как я узнаю что заказ пришел на склад?", answer: "Информация об ответе..." },
        { id: "v3", question: "Покупки на Ебей / Ebay", answer: "Информация об ответе..." },
        { id: "v4", question: "Что делать после того, как я выкупил заказ самостоятельно на ваш адрес?", answer: "Информация об ответе..." },
        { id: "v5", question: "Как купить на виртуальный адрес?", answer: "Информация об ответе..." },
        { id: "v6", question: "Сколько стоит виртуальный адрес?", answer: "Информация об ответе..." },
        { id: "v7", question: "Как купить на виртуальный адрес?", answer: "Информация об ответе..." }
      ]
    },
    {
      title: "Покупки в магазинах Англии, скидки и промкода",
      items: [
        { id: "p1", question: "Анонс скидочных купонов и промкодов", answer: "Информация об ответе..." },
        { id: "p2", question: "Как узнать пришел ли заказ полностью?", answer: "Информация об ответе..." },
        { id: "p3", question: "Как узнать что заказ пришел на склад?", answer: "Информация об ответе..." },
        { id: "p4", question: "Что такое выкуп в компании?", answer: "Информация об ответе..." },
        { id: "p5", question: "Как понять, что заказ куплен?", answer: "Информация об ответе..." },
        { id: "p6", question: "Можно ли купить с частичной предоплатой?", answer: "Информация об ответе..." },
        { id: "p7", question: "Что такое обычный заказ?", answer: "Информация об ответе..." }
      ]
    },
    {
      title: "Доставка из Англии",
      items: [
        { id: "d1", question: "Как часто вы отправляете посылки в Россию?", answer: "Информация об ответе..." },
        { id: "d2", question: "Возможно ли доставка в страны, не указанные на сайте?", answer: "Информация об ответе..." },
        { id: "d3", question: "Сколько стоит доставка в Казахстан и другие страны Азии, какие сроки?", answer: "Информация об ответе..." },
        { id: "d4", question: "Как дешевле всего отправить маленькую посылку в Россию?", answer: "Информация об ответе..." },
        { id: "d5", question: "Как дешевле всего отправить посылку в Россию?", answer: "Информация об ответе..." },
        { id: "d6", question: "Какая стоимость и сроки доставки из Англии в Россию?", answer: "Информация об ответе..." },
        { id: "d7", question: "Что такое обычный заказ?", answer: "Информация об ответе..." }
      ]
    },
    {
      title: "Оплата",
      items: [
        { id: "o1", question: "Где найти реквизиты для оплаты? И как оплатить?", answer: "Информация об ответе..." },
        { id: "o2", question: "Как оплатить через пайпал?", answer: "Информация об ответе..." },
        { id: "o3", question: "Какие способы оплаты вы принимаете из России?", answer: "Информация об ответе..." }
      ]
    },
    {
      title: "Общие вопросы",
      items: [
        { id: "g1", question: "Какой ваш Емайл? Как с вами связаться ? Какой график работы?", answer: "Информация об ответе..." },
        { id: "g2", question: "Я хочу разделить заказ на несколько получателей, как это сделать и сколько стоит?", answer: "Информация об ответе..." },
        { id: "g3", question: "Купил на Ebay, продавец не отправляет заказ, нужен самовывоз. Сколько стоит и как оформить?", answer: "Информация об ответе..." },
        { id: "g4", question: "Сколько стоит удаления вешалок и коробок?", answer: "Информация об ответе..." },
        { id: "g5", question: "Какой срок бесплатного хранения?", answer: "Информация об ответе..." },
        { id: "g6", question: "Сколько стоит консолидация?", answer: "Информация об ответе..." },
        { id: "g7", question: "Как рассчитать стоимость услуг и доставки?", answer: "Информация об ответе..." }
      ]
    },
    {
      title: "Посылки",
      items: [
        { id: "s1", question: "Как отследить посылку, отправленную почтой России?", answer: "Информация об ответе..." },
        { id: "s2", question: "Где найти трек номер на отправленную вами посылку?", answer: "Информация об ответе..." },
        { id: "s3", question: "Что такое адресная книга? Зачем ее заполнять, если адрес есть в моем профиле?", answer: "Информация об ответе..." },
        { id: "s4", question: "Как заполнить декларацию, зачем ее заполнять, если лимит не превышен?", answer: "Информация об ответе..." },
        { id: "s5", question: "Как отправить посылку? Как сделать запрос? Сколько это стоит?", answer: "Информация об ответе..." },
        { id: "s6", question: "Как отправить несколько заказов в одной посылке? Сколько это стоит?", answer: "Информация об ответе..." }
      ]
    }
  ];

  // Функция открытия/закрытия
  const toggleAccordion = (key) => {
    setOpenKey(openKey === key ? null : key);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 font-sans flex flex-col gap-12">
      
      {/* 1. Шапка */}
      <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[40px] flex flex-col items-start text-start gap-1">
        <p className="font-light text-white text-xs opacity-80">
          Главная / Часто задаваемые вопросы
        </p>
        <h1 className="text-[32px] font-bold text-white">
          Отвечаем на вопросы доставки
        </h1>
      </div>

      {/* 2. Поиск FAQ */}
      <div className="w-full">
        <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-[0_4px_25px_rgba(0,0,0,0.05)] border border-gray-50/50">
          <label 
            htmlFor="faq-search" 
            className="block font-bold text-gray-900 text-sm md:text-base mb-6 tracking-wide"
          >
            Поиск в вопросах и ответах:
          </label>

          <div className="relative flex items-center border-b border-gray-700 pb-2 focus-within:border-emerald-500 transition-colors">
            <input
              id="faq-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Введите свой вопрос..."
              className="w-full bg-transparent pr-10 text-gray-600 placeholder-gray-400 font-light text-base md:text-lg focus:outline-none"
            />

            <button 
              type="button" 
              aria-label="Поиск"
              className="absolute right-1 text-[#00C288] hover:text-emerald-600 transition-colors"
            >
              <svg 
                className="w-6 h-6 stroke-current" 
                fill="none" 
                viewBox="0 0 24 24" 
                strokeWidth="1.8"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Секции FAQ */}
      <div className="flex flex-col gap-12">
        {faqSections.map((section, sectionIdx) => {
          // Фильтрация вопросов внутри секции при поиске
          const filteredItems = section.items.filter((item) =>
            item.question.toLowerCase().includes(query.toLowerCase())
          );

          if (filteredItems.length === 0) return null;

          return (
            <section key={sectionIdx} className="w-full">
              <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6">
                {section.title}
              </h2>

              <div className="flex flex-col gap-3">
                {filteredItems.map((item, itemIdx) => {
                  const itemKey = `${sectionIdx}-${itemIdx}`;
                  const isOpen = openKey === itemKey;

                  return (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-gray-100/80 overflow-hidden transition-all duration-200"
                    >
                      <button
                        type="button"
                        onClick={() => toggleAccordion(itemKey)}
                        className="w-full py-4 md:py-5 px-6 md:px-8 flex items-center justify-between text-left gap-4 hover:bg-gray-50/50 transition-colors"
                      >
                        <span className="font-bold text-gray-900 text-xs md:text-sm leading-snug">
                          {item.question}
                        </span>

                        <div className="shrink-0 text-[#00C288]">
                          <svg
                            className={`w-5 h-5 md:w-6 md:h-6 stroke-current transition-transform duration-300 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                            />
                          </svg>
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-6 md:px-8 pb-5 text-gray-600 text-xs md:text-sm border-t border-gray-50 pt-3">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* 4. Баннер соцсетей */}
      <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[40px] flex lg:flex-row flex-col justify-between lg:items-center text-center lg:text-start gap-6 items-center">
        <h2 className="text-white font-bold lg:text-[26px] text-[20px]">
          Остались вопросы? Спросите нас в соцсетях!
        </h2>
        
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