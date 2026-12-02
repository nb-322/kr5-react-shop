import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import LoadState from '../components/LoadState';
import ProductList from '../components/ProductList';
export default function HomePage() {
 const {products,request}=useShop();
 return <><section className="hero"><div><p className="eyebrow">ТВОЁ РАБОЧЕЕ ПРОСТРАНСТВО</p><h1>Хорошие идеи<br/>начинаются с деталей.</h1><p>Наушники, клавиатуры и аксессуары, с которыми приятно работать, учиться и играть.</p><Link className="button" to="/catalog">Смотреть каталог</Link><span className="hero__note">10 товаров · 4 категории · один ShopProject</span></div><div className="hero__visual"><span className="hero__label">ShopProject H1</span><img src={`${import.meta.env.BASE_URL}images/headphones.svg`} alt="Беспроводные наушники ShopProject H1"/><span className="hero__price">Тишина. Музыка. Фокус.<strong>7 900 ₽</strong></span></div></section><section className="benefits"><div><strong>Под твои задачи</strong><p>Техника для учёбы, работы и отдыха</p></div><div><strong>Всё в одном месте</strong><p>Выбирай, сравнивай и собирай корзину</p></div><div><strong>Студентам −10%</strong><p>Промокод STUDENT10 в корзине</p></div></section><section><div className="section-heading"><div><p className="eyebrow">ВЫБОР SHOPPROJECT</p><h2>Начни с любимого</h2></div><Link to="/catalog">Все товары</Link></div><LoadState request={request}><ProductList products={products.slice(0,3)}/>{!products.length && <p className="empty">Товары скоро появятся.</p>}</LoadState></section></>;
}
