
namespace ItransitionTask4.Server.Services
{
    public interface INameService
    {
        string[] GetRandomUnused(IReadOnlyCollection<string> used);
    }
}