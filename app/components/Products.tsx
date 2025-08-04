import styles from '../styles/Products.module.css';

export default function Products() {
  const items = [
    { name: "Digital Blood Pressure Monitor", price: "125.000 د.ع", img: "bp.png" },
    { name: "Wheelchair", price: "285.000 د.ع", img: "wheelchair.png" },
    { name: "Digital Scale", price: "86.000 د.ع", img: "scale.png" },
    { name: "Digital Thermometer", price: "25.000 د.ع", img: "thermo.png" },
    { name: "Medical Face Mask", price: "28.000 د.ع", img: "mask.png" }
  ];
  return (
    <section className={styles.products}>
      {items.map((item, i) => (
        <div key={i} className={styles.card}>
          <img src={`/${item.img}`} alt={item.name} />
          <h3>{item.name}</h3>
          <p>{item.price}</p>
        </div>
      ))}
    </section>
  );
}
