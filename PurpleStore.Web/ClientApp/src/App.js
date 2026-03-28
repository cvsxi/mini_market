import React, { useEffect, useState } from 'react';
import './custom.css';

const deliverySteps = [
  {
    title: 'Замовлення за хвилину',
    text: 'Лаконічна вітрина дає швидко переглянути товари та перейти до оформлення без зайвих кроків.'
  },
  {
    title: 'MSSQL на бекенді',
    text: 'Приклади товарів лежать у SQL Server і автоматично додаються при першому старті застосунку.'
  },
  {
    title: 'Фронтенд на Node.js',
    text: 'React-клієнт запускається через Node.js і працює разом з ASP.NET Core через SPA proxy.'
  }
];

const contactCards = [
  {
    label: 'Instagram',
    value: '@purplepulse.store'
  },
  {
    label: 'Телефон',
    value: '+380 67 555 11 22'
  },
  {
    label: 'Шоурум',
    value: 'Київ, вул. Саксаганського, 18'
  }
];

const heroHeadline = 'Лаконічний фіолетовий магазин із технікою та lifestyle-речами, які виглядають дорого';

const currency = new Intl.NumberFormat('uk-UA', {
  style: 'currency',
  currency: 'UAH',
  maximumFractionDigits: 0
});

function App() {
  const [store, setStore] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let ignore = false;

    const loadStorefront = async () => {
      try {
        const response = await fetch('/api/storefront');

        if (!response.ok) {
          throw new Error('Не вдалося отримати дані магазину.');
        }

        const payload = await response.json();

        if (!ignore) {
          setStore(payload);
          setStatus('ready');
        }
      } catch (error) {
        if (!ignore) {
          setStatus('error');
        }
      }
    };

    loadStorefront();

    return () => {
      ignore = true;
    };
  }, []);

  const products = store?.products ?? [];

  const featuredProduct = products.find((product) => product.isFeatured) ?? products[0];

  return (
    <div className="page">
      <div className="page-glow page-glow-left" />
      <div className="page-glow page-glow-right" />

      <header className="topbar">
        <a className="brandmark" href="#hero">Purple Pulse</a>
        <nav className="topnav">
          <a href="#products">Каталог</a>
          <a href="#benefits">Переваги</a>
          <a href="#contact">Контакти</a>
        </nav>
      </header>

      <main className="site-shell">
        <section className="hero" id="hero">
          <div className="hero-copy">
            <span className="eyebrow">ASP.NET + React + MSSQL</span>
            <h1>{heroHeadline}</h1>
            <p className="hero-text">
              {store?.subheadline ?? 'Підтягуємо каталог з MSSQL і оформлюємо його як сучасну вітрину для локального запуску.'}
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#products">Дивитися товари</a>
              <a className="ghost-button" href="#contact">Зв&apos;язатися</a>
            </div>

            <div className="hero-metrics">
              <article>
                <strong>{products.length || '4'}</strong>
                <span>позиції в каталозі</span>
              </article>
              <article>
                <strong>{store?.totalStock ?? '50+'}</strong>
                <span>одиниць в наявності</span>
              </article>
              <article>
                <strong>1 сторінка</strong>
                <span>без зайвих переходів</span>
              </article>
            </div>
          </div>

          <aside className="hero-card">
            <span className="badge">{store?.offer ?? 'Локальний запуск і жива база'}</span>
            <h2>{featuredProduct?.name ?? 'Nebula Headphones'}</h2>
            <p>{featuredProduct?.description ?? 'Флагманський товар підсвічує ідею магазину ще на першому екрані.'}</p>

            <div className="hero-card-grid">
              <div>
                <span>Категорія</span>
                <strong>{featuredProduct?.category ?? 'Аудіо'}</strong>
              </div>
              <div>
                <span>Ціна</span>
                <strong>{featuredProduct ? currency.format(featuredProduct.price) : '4 590 грн'}</strong>
              </div>
              <div>
                <span>Статус</span>
                <strong>{featuredProduct?.stock ? `В наявності: ${featuredProduct.stock}` : 'Готово до запуску'}</strong>
              </div>
              <div>
                <span>База</span>
                <strong>MSSQL localhost</strong>
              </div>
            </div>
          </aside>
        </section>

        <section className="ticker" aria-label="store benefits">
          {(store?.benefits ?? []).map((benefit) => (
            <span key={benefit}>{benefit}</span>
          ))}
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <span className="eyebrow">Каталог</span>
            <h2>Приклад товарів для демонстрації магазину</h2>
            <p>Усі картки нижче віддаються з `ASP.NET Core` API, а самі товари лежать у `MSSQL`.</p>
          </div>

          {status === 'loading' && <div className="status-panel">Завантажую каталог з бази даних...</div>}
          {status === 'error' && <div className="status-panel status-panel-error">Не вдалося завантажити каталог. Перевір підключення до SQL Server.</div>}

          <div className="product-grid">
            {products.map((product) => (
              <article className={`product-card tone-${product.tone}`} key={product.id}>
                <div className="product-image-wrap">
                  <img className="product-image" src={product.imageUrl} alt={product.name} />
                  <span className="product-badge">{product.badge}</span>
                </div>

                <div className="product-body">
                  <div className="product-meta">
                    <span>{product.category}</span>
                    <strong>{product.isFeatured ? 'Фокус' : 'В наявності'}</strong>
                  </div>

                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="product-footer">
                    <strong>{currency.format(product.price)}</strong>
                    <span>{product.stock} шт. доступно</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="benefits-section" id="benefits">
          <div className="section-heading narrow">
            <span className="eyebrow">Переваги</span>
            <h2>Лендінг виглядає як готовий магазин, а не як тестовий шаблон.</h2>
          </div>

          <div className="benefit-grid">
            {deliverySteps.map((step, index) => (
              <article className="benefit-card" key={step.title}>
                <span className="benefit-index">{`0${index + 1}`}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section">
          <div className="story-card">
            <span className="eyebrow">Стиль</span>
            <h2>Темна фіолетова палітра, глибокі градієнти й картки з м&apos;яким світінням.</h2>
            <p>
              Сайт побудований як односторінковий магазин: герой-блок, товари, переваги та контакти.
              Це зручно для MVP, презентації або стартової вітрини невеликого бренду.
            </p>
          </div>

          <div className="story-stack">
            <article>
              <span>Backend</span>
              <strong>ASP.NET Core 10</strong>
            </article>
            <article>
              <span>Frontend</span>
              <strong>React через Node.js</strong>
            </article>
            <article>
              <span>Database</span>
              <strong>SQL Server localhost</strong>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-heading narrow">
            <span className="eyebrow">Контакти</span>
            <h2>Блок для фінального CTA і способів зв&apos;язку.</h2>
          </div>

          <div className="contact-grid">
            {contactCards.map((card) => (
              <article className="contact-card" key={card.label}>
                <span>{card.label}</span>
                <strong>{card.value}</strong>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
