namespace ItransitionTask4.Server.Services
{
    public interface IHmacService
    {
        string GetKey(string hmac);
        bool TryAdd(string hmac, byte[] key);
    }
}