import { Component } from 'react';
import styles from './Footer.module.css';

class Footer extends Component {
    render() {
        return (
            <footer className={styles.footer}>
                <div>
                    <h3>Movie studio address</h3>
                    <p>1 Quai du Point du Jour, 92100 Boulogne-Billancourt, France</p>
                </div>
                <div>
                    <h3>Director's email</h3>
                    <p>tf1@gmail.com</p>
                </div>
                <div>
                    <h3>Website author's phone number</h3>
                    <p>+380901234567</p>
                </div>
            </footer>
        );
    }
}

export default Footer;
