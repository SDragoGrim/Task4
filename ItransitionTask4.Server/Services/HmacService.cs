using System.Collections.Concurrent;

namespace ItransitionTask4.Server.Services
{
    public class HmacService : IHmacService
    {
        public readonly int MaxSize;

        public HmacService()
        {
            MaxSize = 10_000;
            _hmacDict = new ConcurrentDictionary<string, byte[]>();
        }
        private ConcurrentDictionary<string, byte[]> _hmacDict;

        public bool TryAdd(string hmac, byte[] key)
        {
            if (_hmacDict.Count > MaxSize)
            {
                foreach (var v in _hmacDict.Take(MaxSize / 2).ToArray()) {
                    _hmacDict.TryRemove(v);
                }
            }

            return _hmacDict.TryAdd(hmac, key);
        }

        public string? GetKey(string hmac)
        {
            if (!_hmacDict.TryGetValue(hmac, out byte[] key))
            {
                throw new KeyNotFoundException("Key not found");
            }

            return Convert.ToHexString(key);
        }
        
    }
}
