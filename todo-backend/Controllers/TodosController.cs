using Microsoft.AspNetCore.Mvc;
using todo_backend.Models;
using todo_backend.Services;

namespace todo_backend.Controllers
{
    [ApiController] 
    [Route("api/todos")] 
    public class TodosController : ControllerBase
    {
        private readonly TodoService _todoService;  

        public TodosController(TodoService todoService)
        {
            _todoService = todoService;
        }

        // GET /api/todos
        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_todoService.GetAll());
        }

        // POST /api/todos
        [HttpPost]
        public IActionResult Create([FromBody] TodoItem item)
        {
            var (newItem, error) = _todoService.Create(item.Title);
            
            if (error != null)
                return BadRequest(new { error });

            return CreatedAtAction(nameof(GetAll), newItem);
        }


        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] UpdateTodoRequest request)
        {
            bool updated = _todoService.Update(id, request.IsCompleted);
    
            if (!updated)
                return NotFound(new { error = "משימה לא נמצאה" });

            return NoContent();
        }

        // DELETE /api/todos/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            bool deleted = _todoService.Delete(id);
            
            if (!deleted)
                return NotFound(new { error = "משימה לא נמצאה" });

            return NoContent();
        }
    }
}