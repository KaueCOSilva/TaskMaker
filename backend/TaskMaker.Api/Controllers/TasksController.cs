using Microsoft.AspNetCore.Mvc;
using System.Text.Json.Serialization;

namespace TaskMaker.Api.Controllers;

[ApiController]
[Route("api/tasks")]
public class TasksController : ControllerBase
{
    public record TaskDto(string Title);


    /*
    export interface Task 
    {
        id: number;
        title: string;
        description: string | null;
        status: Status;
        priority: Priority;
        created_at: string;
    }
    
    */

    public record TaskItem(int Id, string Title, string? Description, string Status, string Priority, [property: JsonPropertyName("created_at")] string CreatedAt);

    private static readonly List<TaskItem> Tasks = new()
    {
        new TaskItem(1, "Task 1", "Description 1", "pending", "medium", DateTime.UtcNow.ToString("o")),
        new TaskItem(2, "Task 2", null, "in_progress", "high", DateTime.UtcNow.ToString("o")),
        new TaskItem(3, "Task 3", "Description 3", "done", "low", DateTime.UtcNow.ToString("o"))
    };

    [HttpPost]
    public IActionResult CreateTask(TaskDto taskDto)
    {
        // Implementation for creating a task
        var item = new TaskItem(Tasks.Max(t => t.Id) + 1, taskDto.Title, null, "pending", "medium", DateTime.UtcNow.ToString("o"));
        Tasks.Add(item);
        return Ok(item);
    }

    [HttpGet]
    public IActionResult GetTasks()
    {
        return Ok(Tasks);
    }
}

