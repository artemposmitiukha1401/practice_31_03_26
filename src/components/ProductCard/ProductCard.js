import "./ProductCard.css";

export default function ProductCard(props) {
  return (
    <div className="ProductCard">
      <img src={props.img} alt="Product Card" />
      <h3>{props.name}</h3>
      <p>${props.price}</p>
      <p>{props.desc}</p>
    </div>
  );
}
