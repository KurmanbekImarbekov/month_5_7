import "react";
import "./style.css";
import { useNavigate } from "react-router";
const AboutUsPage = () => {
  const navigate = useNavigate();

  const add_apart_address = () => {
    navigate("/address");
  };

  return (
    <div>
      <button onClick={add_apart_address} className="mainbtn">Добавить квартиру</button>

      <div>
        <h1>О нас</h1>
      </div>
      <div>
        <p>
          Мы — современный сервис аренды квартир, который помогает быстро и
          удобно найти жильё для отдыха, поездок или длительного проживания. На
          нашем сайте вы можете выбрать квартиры на любой вкус: от уютных студий
          до просторных апартаментов. Мы предлагаем только проверенные варианты,
          удобный поиск и комфортное бронирование, чтобы каждый клиент
          чувствовал себя как дома.
        </p>
      </div>
    </div>
  );
};

export default AboutUsPage;
