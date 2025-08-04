import styles from '../styles/Offers.module.css';

export default function Offers() {
  return (
    <section className={styles.offers}>
      <h2>Special Offers</h2>
      <div className={styles.offerBox}>
        <p>Get 5% off on blood glucose meters this month!</p>
        <span>Use code: MED5</span>
      </div>
    </section>
  );
}
