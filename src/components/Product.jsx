import Rating from "./Rating";

export default function Product({id, title, price, description, category, image, rating}) {
  return (
    <tr>
      <td>{id}</td>
      <td>{title}</td>
      <td>{price}</td>
      <td>{description.slice(1, 100)}</td>
      <td>{category}</td>
      <td>
        <img
          src={image}
          alt={title}
          style={{ width: "50px" }}
        />
      </td>
      <td><Rating rate={rating.rate}/></td>
    </tr>
  );
}