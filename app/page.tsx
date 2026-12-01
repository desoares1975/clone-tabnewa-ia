const games = [
  "Kingdon Come: Deliverance II",
  "The Blood of The DawnWalker",
  "Banishers: Gost of new Eden",
  "Vampire the Masquerade: Bloodlines 2",
];

export default function Home() {
  return (
    <main>
      <h1>Games</h1>
      <ul>
        {games.map((game) => (
          <li key={game}>{game}</li>
        ))}
      </ul>
    </main>
  );
}
