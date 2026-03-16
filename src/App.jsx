import Card from './components/Card';
import fotoPikachu from './assets/pikachu.jpg';
import fotoCharmander from './assets/charmander.png';
import fotoBulba from './assets/bulba.png';

function App() {
        const pokemons = [
        {
            id: 1,
            nome: 'Pikachu',
            tipo: 'Eletrico',
            imagem: fotoPikachu
        },
        {
            id: 2,
            nome: 'Charmander',
            tipo: 'Fogo',
            imagem: fotoCharmander
        },
        {
            id: 3,
            nome: 'Bulbasaur',
            tipo: 'Grama',
            imagem: fotoBulba
        },
    ];

    return (
        <>
            {pokemons.map((pokemon) => (
                <Card
                    key={pokemon.id}
                    nome={pokemon.nome}
                    tipo={pokemon.tipo}
                    imagem={pokemon.imagem}
                />
            ))}
        </>
    );
}

export default App
