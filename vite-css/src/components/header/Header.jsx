import styles from "./Header.module.css";

function Header() {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.logo}>
        Taha <span>Dev</span>
      </h1>

      <div className={styles.rightSection}>
        <div className={styles.searchBox}>
          <input type="text" placeholder="Search..." />
        </div>

        <ul className={styles.navLinks}>
          <li><a href="#">Home</a></li>
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Header;