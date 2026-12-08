import { Link } from 'react-router';
import MainNav from '../navigation/MainNav.jsx';
import UserMenu from '../auth/UserMenu.jsx';
import pigLogo from '../../assets/pig.jpg';

export default function SiteHeader({ title, links }) {
  return (
    <header className="site-header">
      <Link className="site-logo" to="/" aria-label={title}>
        <img src={pigLogo} alt={title} />
      </Link>
      <MainNav links={links} />
      <UserMenu />
    </header>
  );
}