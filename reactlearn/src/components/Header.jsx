import './css/Header.css';
import chefLogo from '../assets/chefLogo.png';

export function Header() {
return(
    <header className='header'>
        <img className="img-header" src={chefLogo} alt="chefLogo" />
        <h2 className='h2-header'>Your Local AI Chef</h2>
    </header>
)
}