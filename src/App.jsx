import "./App.css";

function App() {
  return (
    <div className="website">
      <nav>
        <h2>MINHDEV</h2>

        <div className="menu">
          <a href="#home">Trang chủ</a>
          <a href="#about">Giới thiệu</a>
          <a href="#contact">Liên hệ</a>
        </div>
      </nav>

      <main id="home">
        <section className="hero">
          <div>
            <p className="tag">MY FIRST WEBSITE</p>

            <h1>
              Xin chào, mình đang
              <span> học lập trình Web.</span>
            </h1>

            <p className="description">
              Đây là website đầu tiên mình xây dựng bằng React và tự deploy lên
              Internet.
            </p>

            <div className="buttons">
              <a className="primary" href="#about">
                Khám phá
              </a>

              <a className="secondary" href="#contact">
                Liên hệ
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <p>GIỚI THIỆU</p>
          <h2>Website đầu tiên của tôi</h2>
          <p>
            Tôi đang học React, JavaScript và phát triển Web. Đây là project
            thực hành deploy frontend đầu tiên.
          </p>
        </section>

        <section id="contact" className="section">
          <p>LIÊN HỆ</p>
          <h2>Let's build something.</h2>
          <p>Email: hello@example.com</p>
        </section>
      </main>
    </div>
  );
}

export default App;
