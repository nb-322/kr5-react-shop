import { NavLink, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
export default function Header() {
  const {count} = useShop();
  return <header className="header"><div className="container header__inner"><Link to="/" className="brand">Shop<span>Project</span><small>Техника для твоих идей</small></Link><nav aria-label="Основная навигация"><NavLink to="/" end>Главная</NavLink><NavLink to="/catalog">Каталог</NavLink><NavLink to="/order">Заявка</NavLink><NavLink to="/cart" className="cart-link">Корзина <span className="counter">{count}</span></NavLink></nav></div></header>;
}
