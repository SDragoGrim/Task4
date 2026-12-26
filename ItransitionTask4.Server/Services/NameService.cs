namespace ItransitionTask4.Server.Services
{
    public class NameService : INameService
    {
        private readonly string[] Names =
        [
            "Rock", "Paper", "Scissors", "Lizard", "Spock",
            "Fire", "Water", "Wind", "Earth", "Lightning", "Ice", "Shadow", "Light", "Thunder", "Storm",
            "Dragon", "Phoenix", "Kraken", "Hydra", "Griffin", "Wolf", "Tiger", "Eagle", "Serpent", "Bear",
            "Sword", "Shield", "Spear", "Axe", "Hammer", "Bow", "Dagger",
            "Wizard", "Knight", "Ninja", "Pirate", "Samurai", "Viking", "Robot", "Golem", "Vampire", "Ghost", "Titan",
            "Sun", "Moon", "Star", "Comet", "Meteor", "Nova", "Eclipse",
            "Osiris", "Anubis", "Zeus", "Thor", "Odin", "Loki", "Ra", "Hermes", "Athena",
            "Borg", "Cyborg", "Laser", "Plasma", "Bomb", "Volcano", "Tornado", "Tsunami", "Avalanche",
        ];


        public string[] GetRandomUnused(IReadOnlyCollection<string> used)
        {
            var taken = new HashSet<string>(used);
            string[] free = Names.Where(name => !taken.Contains(name)).ToArray();
            var random = new Random();
            random.Shuffle(free);
            return free.Take(2).ToArray();
        }

    }
}
