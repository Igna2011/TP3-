* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #171923;
    color: white;
    min-height: 100vh;
}

header {
    text-align: center;
    padding: 35px 20px;
    background: #e63946;
    box-shadow: 0 4px 15px #0005;
}

header h1 {
    font-size: 40px;
    letter-spacing: 5px;
}

header p {
    margin-top: 10px;
    color: #ffe5e5;
}

main {
    max-width: 1200px;
    margin: auto;
    padding: 30px 20px;
}

.buscador {
    text-align: center;
    margin-bottom: 30px;
}

.buscador input {
    width: 100%;
    max-width: 400px;
    padding: 14px;
    border: none;
    border-radius: 10px;
    outline: none;
    font-size: 16px;
}

#pokemon-container {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 20px;
}

.pokemon {
    background: #252a3a;
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    transition: transform 0.2s;
    border: 2px solid transparent;
}

.pokemon:hover {
    transform: translateY(-6px);
    border-color: #e63946;
}

.pokemon img {
    width: 140px;
    height: 140px;
    object-fit: contain;
}

.pokemon h2 {
    text-transform: capitalize;
    margin: 10px 0;
    font-size: 22px;
}

.numero {
    color: #a0aec0;
    font-size: 14px;
}

.tipos {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 12px;
    flex-wrap: wrap;
}

.tipo {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 12px;
    color: white;
    background: #555;
}

.cargando {
    text-align: center;
    grid-column: 1 / -1;
    color: #a0aec0;
}

@media (max-width: 500px) {
    header h1 {
        font-size: 30px;
    }

    #pokemon-container {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }

    .pokemon {
        padding: 12px;
    }

    .pokemon img {
        width: 110px;
        height: 110px;
    }
}
