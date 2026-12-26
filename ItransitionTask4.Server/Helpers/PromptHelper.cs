using System.Text;

namespace ItransitionTask4.Server.Helpers;

public static class PromptHelper
{
    public static string SystemPrompt(string[] moves)
    {
        var rules = GetRules(moves);

        return $"""
            You help advicer for the player of a rock-paper-scissors card game.
            Set default lang En or Ru.
            Rules:
            {rules}
            Same moves are a draw.
            The demon picks a random move, so no move or strategy is better than another.
            Answer in 1-3 sentences, in the language of the question, only about this game.
            You need just give advice and no more.
        """;
    }

    private static string GetRules(string[] moves)
    {
        var rules = new StringBuilder();

        for (int i = 0; i < moves.Length; i++)
        {
            var beats = new List<string>();

            for (int step = 1; step < moves.Length; step += 2)
            {
                beats.Add(moves[(i + step) % moves.Length]);
            }

            rules.AppendLine($"{moves[i]} beats {string.Join(", ", beats)}");
        }

        return rules.ToString();
    }
}
