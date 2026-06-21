import React from 'react'
import styles from './Button.module.css';

const Button = () => {
  return (
    <div>
      <section className={styles.hero}>
  <h1>Build Amazing Websites</h1>
  <p>
    Create fast, modern and responsive web applications with React.
  </p>

  <div className={styles.buttons}>
    <button className={styles.primary}>Get Started</button>
    <button className={styles.secondary}>Learn More</button>
  </div>
</section>
 
 <div className={styles.stats}>
  <div>
    <h2>10K+</h2>
    <p>Users</p>
  </div>

  <div>
    <h2>500+</h2>
    <p>Projects</p>
  </div>

  <div>
    <h2>99%</h2>
    <p>Success Rate</p>
  </div>
</div>

<section className={styles.features}>
  <div className={styles.card}>
    <h3>⚡ Fast</h3>
    <p>Optimized for maximum performance.</p>
  </div>

  <div className={styles.card}>
    <h3>🔒 Secure</h3>
    <p>Your data is always protected.</p>
  </div>

  <div className={styles.card}>
    <h3>🎨 Modern</h3>
    <p>Beautiful UI with responsive design.</p>
  </div>
</section>


 <div className={styles.class}>
<h2 >Our Services</h2>
</div>

<div className={styles.services}>
  <div>Web Development</div>
  <div>UI/UX Design</div>
  <div>SEO Optimization</div>
</div>

<section className={styles.testimonial}>
  <h2>What Our Clients Say</h2>

  <p>
    "The best web development team we've worked with."
  </p>

  <h4>- Taha</h4>
</section>



<footer className={styles.footer}>
  <div className={styles.footerContent}>
    
    <h3 className={styles.logo}>Taha Dev</h3>

    <p className={styles.text}>
      Building modern web experiences with clean UI and performance.
    </p>

    <div className={styles.links}>
      <a href="#">Home</a>
      <a href="#">Services</a>
      <a href="#">About</a>
      <a href="#">Contact</a>
    </div>

    <p className={styles.copy}>
      © 2026 Taha . All rights reserved.
    </p>

  </div>
</footer>


    </div>
  )
}

export default Button
