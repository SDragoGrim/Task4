using ItransitionTask4.Server.Classes;
using ItransitionTask4.Server.Helpers;
using Microsoft.AspNetCore.Mvc;
using OpenAI.Chat;

namespace ItransitionTask4.Server.Controllers;


[ApiController]
[Route("[action]")]
public class ChatController : ControllerBase
{
    private readonly ILogger<ChatController> _logger;
    private readonly ChatClient _chat;
    public ChatController(ILogger<ChatController> logger, ChatClient chat)
    {
        _logger = logger;
        _chat = chat;
    }

    [HttpPost]
    public async Task<ActionResult<string>> Ask(ChatRequest request)
    {
        try
        {
            var messages = new ChatMessage[] {
                new SystemChatMessage(PromptHelper.SystemPrompt(request.Moves)),
                new UserChatMessage(request.Question)
            };

            ChatCompletion completion = await _chat.CompleteChatAsync(messages);

            return completion.Content[0].Text;
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }

    }
}