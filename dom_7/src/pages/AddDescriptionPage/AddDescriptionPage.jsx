import "react";
import { useState } from "react";
import { useNavigate } from "react-router";

const AddDescriptionPage = () => {
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const add_apart_view = () => {
    if(description === "" || description.length <= 3) {
      return alert("строка не может быть пустой")
    }
    const existing = JSON.parse(localStorage.getItem("apartment"))
  
  localStorage.setItem("apartment", JSON.stringify({
    ...existing,
    description: description
  }))
    navigate("/view");
  };

  return (
    <div>
      <textarea
        name="descript"
        id="desc"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          width: "100%",
          minHeight: "100px",
          padding: "10px",
          fontSize: "16px",
          border: "1px solid #ccc",
          borderRadius: "4px",
          boxSizing: "border-box",
          resize: "vertical",
        }}
      ></textarea>
      <button onClick={add_apart_view}>Добавить квартиру</button>
    </div>
  );
};

export default AddDescriptionPage;
