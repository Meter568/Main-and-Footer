import { Component } from 'react';
import logo from '../../assets/logo-movie.png';
import styles from './Main.module.css';

export class Main extends Component {
    movie = {
        name: 'Taxi 2',
        post: 'A Japanese minister travels to Marseille to sign an agreement. Here, he is abducted. Detective Emilien joins forces with Daniel, who is known for his efficient driving, to save the day.',
        cast: [
            'Samy Naceri as Daniel Morales',
            'Frédéric Diefenthal as Émilien Coutant-Kerbalec',
            'Emma Sjöberg as Petra',
            'Bernard Farcy as Commissaire Gérard Gibert',
            'Ko Suzuki as Katano',
        ],
        country: 'France',
        studio: 'TF1 Films Production',
        genre: 'Action comedy',
        date: '25 March 2000',
    };
    render() {
        return (
            <main className={styles.main}>
                <img
                    className={styles.logo}
                    src={logo}
                    alt={this.movie.name}
                />
                <div className={styles.infor}>
                    <h1>{this.movie.name}</h1>
                    <section className={styles.section}>
                        <h2>Post</h2>
                        <p>{this.movie.post}</p>
                    </section>
                    <section className={styles.section}>
                        <h2>Cast</h2>
                        <ul>
                            {this.movie.cast.map((actor, i) => (
                                <li key={i}>{actor}</li>
                            ))}
                        </ul>
                    </section>
                    <section className={styles.section}>
                        <h2>General information</h2>
                        <p>Country: {this.movie.country}</p>
                        <p>Studio: {this.movie.studio}</p>
                        <p>Genre: {this.movie.genre}</p>
                        <p>Release date: {this.movie.date}</p>
                    </section>
                </div>
            </main>
        );
    }
}

export default Main;
