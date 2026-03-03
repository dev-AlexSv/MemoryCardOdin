import { useEffect, useState } from "react";
import "../styles/cardlist.css";
import { Card } from "./Card";

export function CardList({ limit, onCardClick }) {
    const [pokes, setPokes] = useState([]);

    useEffect(() => {
        async function fetchPokemon() {
            const ids = Array.from({ length: limit }, (_, i) => i + 1);
            const alreadyLoadedIds = new Set(pokes.map((p) => p.id));
            const newIds = ids.filter((id) => !alreadyLoadedIds.has(id));

            const results = await Promise.all(
                newIds.map(async (id) => {
                    try {
                        const res = await fetch(
                            `https://pokeapi.co/api/v2/pokemon/${id}`,
                        );
                        const data = await res.json();
                        return {
                            id: data.id,
                            name: data.name,
                            imgUrl: data.sprites.front_default,
                        };
                    } catch (err) {
                        console.error("Error fetching Pokémon:", err);
                        return null;
                    }
                }),
            );

            setPokes((prev) => [...prev, ...results.filter(Boolean)]);
        }

        fetchPokemon();
    }, [limit]);

    return (
        <>
            <h1>Cards</h1>
            <div id="card-container">
                {pokes.map((poke) => (
                    <Card
                        key={poke.id}
                        name={poke.name}
                        src={poke.imgUrl}
                        onClick={() => onCardClick(poke.id)}
                    />
                ))}
            </div>
        </>
    );
}
