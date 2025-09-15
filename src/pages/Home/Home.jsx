import styles from "./Home.module.css";
import profileImg from "../../assets/images/profile.png";

function Home() {
  return (
    <section>
      <div className={styles.banner}>
        <div className={styles.bannerRight}>
          <img className={styles.profileImg} src={profileImg} alt="Profile" />
        </div>
        <div className={styles.bannerContent}>
          <h4>Hi, I am</h4>
          <h1>Yn1shZ</h1>
          <h2>Front-end Developer</h2>
          <div className={styles.contentBottom}>
            <div>
              <a href="https://github.com/godwu69">
                <img
                  src="https://img.icons8.com/?size=100&id=62856&format=png&color=000000"
                  alt="github"
                  className={styles.icon}
                />
              </a>
            </div>
            <div>
              <a href="https://www.facebook.com/nguyen.hoang.871575/">
                <img
                  src="https://img.icons8.com/?size=100&id=118466&format=png&color=000000"
                  alt="facebook"
                  className={styles.icon}
                />
              </a>
            </div>
            <div>
              <a
                href="mailto:godwu69@gmail.com"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <img
                  src="https://img.icons8.com/?size=100&id=60688&format=png&color=000000"
                  alt="mail"
                  className={styles.icon}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
