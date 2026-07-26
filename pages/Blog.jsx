import whatsappImg from "../src/assets/Ватсап.png";
import viberImg from "../src/assets/Вайбер.png";
import chatImg from "../src/assets/Ватсап.png"; 
import img from "../src/assets/фото.png"

import img1 from "../src/assets/image 1.png"
import img2 from "../src/assets/фото (1).png"
import img3 from "../src/assets/фото (2).png"
import img4 from "../src/assets/фото (3).png"
import img5 from "../src/assets/фото (4).png"
import img6 from "../src/assets/фото (5).png"
import img7 from "../src/assets/фото (6).png"
import img8 from "../src/assets/фото (7).png"
import img9 from "../src/assets/фото (8).png"
import img10 from "../src/assets/фото (9).png"
import img11 from "../src/assets/фото (10).png"






const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Интернет-магазин Urban Outfitters в UK: обзор",
      date: "23.03.2023",
      readTime: "5 минут",
      image: img1,
      alt: "Urban Outfitters"
    },
      {
      id: 20,
      title: "Overstock. Брендовые товары по доступным ценам",
      date: "22.03.2023",
      readTime: "4 минуты",
      image: img,
      alt: "Overstock"
    },
    {
      id: 2,
      title: "Overstock. Брендовые товары по доступным ценам",
      date: "22.03.2023",
      readTime: "4 минуты",
      image: img2,
      alt: "Overstock"
    },
    {
      id: 3,
      title: "Skechers с Amazon. Удобная обувь для всей семьи",
      date: "20.03.2023",
      readTime: "6 минут",
      image: img3,
      alt: "Skechers"
    },
    
    {
      id: 5,
      title: "Как купить кроссовки Balenciaga на 30 000 рублей дешевле?",
      date: "15.03.2023",
      readTime: "5 минут",
      image: img4,
      alt: "Sneakers"
    },
    {
      id: 6,
      title: "\"Вансы\". Крутые кеды, которые не выйдут из моды никогда!",
      date: "12.03.2023",
      readTime: "4 минуты",
      image: img5,
      alt: "Vans"
    },
      {
      id: 7,
      title: "Skechers с Amazon. Удобная обувь для всей семьи",
      date: "20.03.2023",
      readTime: "6 минут",
      image: img6,
      alt: "Skechers"
    },
    
    {
      id: 8,
      title: "Как купить кроссовки Balenciaga на 30 000 рублей дешевле?",
      date: "15.03.2023",
      readTime: "5 минут",
      image: img7,
      alt: "Sneakers"
    },
    {
      id: 9,
      title: "\"Вансы\". Крутые кеды, которые не выйдут из моды никогда!",
      date: "12.03.2023",
      readTime: "4 минуты",
      image: img8,
      alt: "Vans"
    },
      {
      id: 10,
      title: "Skechers с Amazon. Удобная обувь для всей семьи",
      date: "20.03.2023",
      readTime: "6 минут",
      image: img9,
      alt: "Skechers"
    },
    
    {
      id: 11,
      title: "Как купить кроссовки Balenciaga на 30 000 рублей дешевле?",
      date: "15.03.2023",
      readTime: "5 минут",
      image: img10,
      alt: "Sneakers"
    },
    {
      id: 12,
      title: "\"Вансы\". Крутые кеды, которые не выйдут из моды никогда!",
      date: "12.03.2023",
      readTime: "4 минуты",
      image: img11,
      alt: "Vans"
    },
      {
      id: 25,
      title: "Overstock. Брендовые товары по доступным ценам",
      date: "22.03.2023",
      readTime: "4 минуты",
      image: img2,
      alt: "Overstock"
    },
    {
      id: 39,
      title: "Skechers с Amazon. Удобная обувь для всей семьи",
      date: "20.03.2023",
      readTime: "6 минут",
      image: img3,
      alt: "Skechers"
    },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 py-12 font-sans flex flex-col gap-12">
      
      
      <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[40px] flex flex-col items-start text-start gap-1">
        <p className="font-light text-white text-xs opacity-80">Главная / Блог</p>
        <h1 className="text-[32px] font-bold text-white">Блог</h1>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <div 
            key={post.id} 
            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col justify-between p-4 transition hover:shadow-md"
          >
            <div>
              <div className="h-48 bg-gray-100 rounded-xl overflow-hidden mb-4 flex items-center justify-center">
                {post.isTargetPlaceholder ? (
                  /* Реалистичная заглушка Target со скриншота */
                  <div className="relative w-full h-full flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url('https://unsplash.com')` }}>
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                      <span className="text-[#CC0000] font-black text-3xl tracking-wider">TARGET</span>
                    </div>
                  </div>
                ) : (
                  <img 
                    src={post.image} 
                    alt={post.alt} 
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <h3 className="font-bold text-gray-900 leading-snug mb-2 hover:text-[#5B52A3] cursor-pointer text-base">
                {post.title}
              </h3>
            </div>
            <div className="flex justify-between items-center text-xs text-gray-400 mt-4">
              <span>{post.date}</span>
              <span>Читать {post.readTime}</span>
            </div>
          </div>
        ))}
      </div>

     
      <div className="flex justify-center items-center space-x-2">
        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">1</button>
        <button className="w-10 h-10 rounded-full bg-[#5B52A3] flex items-center justify-center text-white font-medium">2</button>
        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">3</button>
        <span className="text-gray-400 px-1">...</span>
        <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition">10</button>
      </div>

     
      <div className="rounded-[36px] bg-gradient-to-r from-[#5B52A3] to-[#40B8EA] lg:px-[50px] px-[20px] py-[40px] flex lg:flex-row flex-col justify-between lg:items-center lg:text-start text-center gap-6 items-center">
        <h2 className="text-white font-bold lg:text-[26px] text-[20px]">
          Остались вопросы? Спросите нас в соцсетях!
        </h2>
        <div className="flex gap-[12px] items-center">
          <a href="#" className="hover:opacity-80 transition"><img src={whatsappImg} alt="WhatsApp" className="w-10 h-10 object-contain" /></a>
          <a href="#" className="hover:opacity-80 transition"><img src={viberImg} alt="Viber" className="w-10 h-10 object-contain" /></a>
          <a href="#" className="hover:opacity-80 transition"><img src={chatImg} alt="Chat" className="w-10 h-10 object-contain" /></a>
        </div>
      </div>
      
    </main>
  );
};

export default Blog;
