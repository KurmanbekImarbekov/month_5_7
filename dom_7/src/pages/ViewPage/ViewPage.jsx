import "react";
import "./style.css";
import { useNavigate } from "react-router";
const ViewPage = () => {
  const apartment = JSON.parse(localStorage.getItem("apartment"));
  const navigate = useNavigate()
  const main_fn = () => {
    navigate(-3)
  }
  return (
    <div>
      <h1>Ваша квартира</h1>

    <div className="inner">
      <div className="block">
        <p>{apartment.address}</p>
        <p>{apartment.house_num}</p>
        <p>{apartment.square}м²</p>
        <p>{apartment.description}</p>
      </div>
    </div>
    <button onClick={main_fn}>Главная</button>
    </div>
  );
};

export default ViewPage;
