import logo from "../src/assets/Лого.png";
import social from "../src/assets/Соцсети.png";
import user from "../src/assets/User.png";

import { Link, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      <header className="flex justify-between items-center px-10 py-5">
        <img src={logo} alt="Logo" />

        <div className="flex gap-6">
          <Link to="/">Как покупать</Link>
          <Link to="/sales">Распродажи</Link>
          <Link to="/prices">Цены</Link>
          <Link to="/help">Помощь</Link>
          <Link to="/bonuses">Бонусы</Link>
          <Link to="/blog">Блог</Link>
          <Link to="/shops">Магазины</Link>
        </div>

        <div className="flex gap-[30px]">
          <div className="flex items-center gap-[10px]">
            <img src={user} alt="User" />
            <p>Вход</p>
          </div>

          <button className="text-white lg:inline hidden font-medium rounded-[36px] px-[20px] py-[15px] bg-[#00C97B] shadow-md shadow-[#01CB7C33]">
            Связаться с нами
          </button>
        </div>
      </header>

      <Outlet />

      <footer>
        <div className="box2 max-w-[1500px] m-auto lg:px-[50px] flex flex-col gap-[50px] my-[20px] py-[30px] px-[20px]">
          <div className="flex justify-evenly lg:flex-row flex-col lg:text-start lg:items-start items-center text-center gap-10">
            <div className="flex flex-col items-start gap-[20px]">
              <img src={logo} alt="Logo" />
              <img src={social} alt="Social" />
            </div>

            <div className="flex flex-col gap-[5px] text-[14px] font-light">
              <p className="font-medium text-[16px]">О компании</p>
              <p>Услуги</p>
              <p>Цены</p>
              <p>Отзывы</p>
              <p>Контакты</p>
              <p>Вакансии</p>
              <p>Соглашение о персональных данных</p>
              <p>Условия использования</p>
            </div>

            <div className="flex flex-col gap-[5px] text-[14px] font-light">
              <p className="font-medium text-[16px]">Полезное</p>
              <p>Как работает наш сервис</p>
              <p>Как покупать с оператором</p>
              <p>Ответы на частые вопросы</p>
              <p>Популярные магазины</p>
              <p>Черный список магазинов</p>
              <p>Актуальные распродажи</p>
            </div>

            <div className="flex flex-col gap-[5px] text-[14px] font-light">
              <p className="font-medium text-[16px]">Информация</p>
              <p>Как работает наш сервис</p>
              <p>Как покупать с оператором</p>
              <p>Ответы на частые вопросы</p>
              <p>Популярные магазины</p>
              <p>Черный список магазинов</p>
              <p>Актуальные распродажи</p>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-[30px]">
            <p className="text-[14px] font-light text-center">
              © 2021 Okeypost. Все права защищены.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}