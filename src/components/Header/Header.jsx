import { Component } from 'react';
import logo from '../../assets/logo.png';
import styles from './Header.module.css';

class Header extends Component {
    movies = ['Taxi 2', 'Harry Potter', 'LOTR'];
    render() {
        return (
            <header className={styles.header}>
                <img
                    className={styles.logo}
                    src={logo}
                    alt="logo"
                />
                <ul className={styles.list}>
                    {this.movies.map((movie, i) => (
                        <li key={i}>{movie}</li>
                    ))}
                </ul>
                <button className={styles.btn}>Login</button>
            </header>
        );
    }
}

export default Header;
