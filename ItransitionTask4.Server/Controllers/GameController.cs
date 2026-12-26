using ItransitionTask4.Server.Services;
using Microsoft.AspNetCore.Mvc;
using System.Security.Cryptography;
using System.Text;

namespace ItransitionTask4.Server.Controllers;

[ApiController]
[Route("[action]")]
public class GameController : ControllerBase
{

    private readonly ILogger<GameController> _logger;
    private readonly IHmacService _hmacService;
    private readonly INameService _nameService;

    public GameController(ILogger<GameController> logger, IHmacService hmacService, INameService nameService)
    {
        _logger = logger;
        _hmacService = hmacService;
        _nameService = nameService;
    }

    [HttpGet]
    public ActionResult<string> GetHmac(string cardName)
    {
        try
        {
            var tokenBytes = RandomNumberGenerator.GetBytes(32);

            var hmac = HMACSHA256.HashData(tokenBytes, Encoding.UTF8.GetBytes(cardName));
            var hmacHex = Convert.ToHexString(hmac);

            _logger.LogInformation(hmacHex);

            _hmacService.TryAdd(hmacHex, tokenBytes);
            return hmacHex;
        }
        catch (Exception e)
        {
            return BadRequest(e.Message);
        }
    }

    [HttpGet]
    public ActionResult<string> GetKey(string hmac)
    {
        try
        {
            var key = _hmacService.GetKey(hmac);
            return key;
        }
        catch (KeyNotFoundException e)
        {
            return NotFound(e.Message);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message);
        }

    }

    [HttpGet]
    public ActionResult<string> GetRandomCardIndex(int cardCount)
    {
        try
        {
            var index = (RandomNumberGenerator.GetInt32(cardCount)).ToString();
            _logger.LogInformation(index);
            return index;
        }
        catch (Exception e)
        {
            return BadRequest(e.Message);
        }


    }

    [HttpGet]
    public ActionResult<string[]> GetNames([FromQuery] string[] used)
    {
        try
        {
            return _nameService.GetRandomUnused(used);
        }
        catch (Exception e)
        {
            return BadRequest(e.Message);
        }
    }
}
