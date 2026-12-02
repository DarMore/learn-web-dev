export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">ÉLAIRE</span>
          <p className="footer-desc">
            Салон красоты и ухода за собой в центре Москвы
          </p>
        </div>
        <div className="footer-col">
          <span className="footer-title">КОНТАКТЫ</span>
          <p className="footer-line-item">ул. Садовая, 15, Москва</p>
          <a className="footer-phone" href="tel:+74951234567">
            +7 (495) 123-45-67
          </a>
        </div>
        <div className="footer-col">
          <span className="footer-title">РЕЖИМ РАБОТЫ</span>
          <p className="footer-line-item">Пн–Пт: 9:00 – 21:00</p>
          <p className="footer-line-item">Сб–Вс: 10:00 – 19:00</p>
        </div>
      </div>
      <div className="footer-divider"></div>
      <div className="footer-bottom">
        <span>© 2025 ÉLAIRE. Все права защищены.</span>
        <a href="#">Политика конфиденциальности</a>
      </div>
    </footer>
  );
}
