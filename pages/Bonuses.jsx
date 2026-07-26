import whatsappImg from "../src/assets/Ватсап.png";
import viberImg from "../src/assets/Вайбер.png";
import bannerIllustration from "../src/assets/Ресурс 1 7.png"



export default function Bonuses() {

const features = [
    {
      id: 1,
      // Замените пути иконки на свои SVG/PNG изображения
      icon: (
        <svg className="w-10 h-10 text-[#00A1C1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
        </svg>
      ),
      title: "Дарим скидку 10% вашим друзьям и подписчикам",
      description:
        "На их первую отправленную посылку. Вам есть чем мотивировать зарегистрироваться именно по вашему реферальному коду или ссылке."
    },
    {
      id: 2,
      icon: (
        <svg className="w-10 h-10 text-[#00A1C1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Платим по £3 за отправленную посылку",
      description:
        "Когда клиент, привлеченный по вашей ссылке, отправляет посылку — на ваш счет поступает $3. Вы можете оплачивать этими деньгами ваши посылки или выводить их себе на счет."
    },
    {
      id: 3,
      icon: (
        <svg className="w-10 h-10 text-[#00A1C1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
      title: "Промо на любой вкус",
      description:
        "Автоматические или персональные реферальные коды для отправки друзьям или подписчикам в мессенджеры или социальные сети, а также реферальные ссылки и баннеры для ваших сайтов."
    },
    {
      id: 4,
      icon: (
        <svg className="w-10 h-10 text-[#00A1C1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      title: "Выплаты по запросу",
      description:
        "Платим по первому вашему требованию без задержек и других сложностей. Если на счету менее $50 – вы можете тратить их на оплату товаров или доставки. Если больше – выводить на свой счет."
    },
    {
      id: 5,
      icon: (
        <svg className="w-10 h-10 text-[#00A1C1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Начисляем кэшбэк £1 на 1 посылку",
      description:
        "За каждую отправленную посылку, возможность оплатить после бонусного счета в 10 фунтов"
    }
  ];




  return (
    <div>
           <section>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
          <div className="van rounded-[36px] lg:h-[380px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[50px] flex flex-col lg:items-start lg:text-start text-center gap-[25px] items-center">
            <p className="font-light text-white">Главная / Бонусы и партнёрская программа</p>
            <h1 className="lg:text-[35px] text-[28px] font-bold text-white">
              Бонусы и партнёрская программа
            </h1>
            <h2 className="lg:text-[24px] text-[20px] font-bold text-white">
             Платим $3 с каждой отправленной посылки

            </h2>
            <button className="text-white font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
              Начать зарабатывать
            </button>
          </div>
        </div>
      </section>


      <section className="w-full max-w-[1500px] mx-auto px-5 lg:px-[50px] py-12 font-sans">
      {/* Заголовок секции */}
      <h2 className="text-2xl md:text-3xl lg:text-[36px] font-bold text-gray-900 mb-8 lg:mb-10 tracking-tight">
        Зарабатывать с нами — проще простого:
      </h2>

      {/* Сетка карточек (2 колонки) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {features.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-[24px] p-6 lg:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-gray-100/60 flex flex-col items-start gap-4 transition-all duration-200 hover:shadow-md"
          >
            {/* Иконка */}
            <div className="w-12 h-12 flex items-center justify-center">
              {item.icon}
            </div>

            {/* Название карточки */}
            <h3 className="font-bold text-gray-900 text-base lg:text-lg leading-snug">
              {item.title}
            </h3>

            {/* Описание */}
            <p className="text-gray-500 font-light text-xs lg:text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>

<section>
      <div className="box2 max-w-[1500px] m-auto lg:px-[50px] my-[20px] px-[20px]">
        <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[60px] px-[20px] py-[40px] flex lg:flex-row flex-col items-center justify-between gap-[30px] overflow-hidden">
          
          {/* Левая часть: Иллюстрация */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <img 
              src={bannerIllustration} 
              alt="Готовы начать зарабатывать вместе с нами?" 
              className="max-h-[280px] w-auto object-contain"
            />
          </div>

          {/* Правая часть: Контент (заголовок, подзаголовок, кнопка) */}
          <div className="w-full lg:w-1/2 flex flex-col items-start lg:text-start text-center lg:items-start items-center gap-[16px]">
            <h2 className="text-white font-extrabold lg:text-[32px] text-[24px] leading-tight">
              Готовы начать зарабатывать вместе с нами?
            </h2>
            
            <p className="text-white text-xs md:text-sm font-light opacity-90">
              Присоединяйтесь к партнерской программе Okeypost.com уже сегодня!
            </p>

            <button 
              type="button"
              className="mt-[10px] bg-[#00C288] hover:bg-[#00a876] text-white font-bold text-sm px-[36px] py-[14px] rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-105"
            >
              Присоединиться
            </button>
          </div>

        </div>
      </div>
    </section>


    </div>
  )
}
