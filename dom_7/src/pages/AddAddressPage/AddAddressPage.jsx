import "react";
import "./style.css";
import { useNavigate } from "react-router";
import { useState } from "react";
const AddAdressPage = () => {
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [square, setSquare] = useState("");

  const navigate = useNavigate();

  const add_apart_info = () => {
    if (address === "" || address.length <= 3) {
      return alert("строка не может быть пустой ");
    }
    if (number === "" || address.length <= 0) {
      return alert("строка не может быть пустой");
    }
    if (square === "" || address.length <= 3) {
      return alert("строка не может быть пустой");
    }
    localStorage.setItem(
      "apartment",
      JSON.stringify({
        address: address,
        house_num: number,
        square: square,
      }),
    );

    navigate("/description");
  };
  return (
    <div>
      <div className="descript">
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="адрес"
          type="text"
        />
        <input
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          placeholder="номер дома"
          type="number"
        />
        <input
          value={square}
          onChange={(e) => setSquare(e.target.value)}
          placeholder="площадь квартиры"
          type="number"
        />
        <button onClick={add_apart_info}>Далее</button>
      </div>
    </div>
  );
};

export default AddAdressPage;
