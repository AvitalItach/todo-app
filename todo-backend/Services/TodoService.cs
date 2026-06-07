using todo_backend.Models;
namespace todo_backend.Services
{
    public class TodoService
    {
        private readonly List<TodoItem> _todos = new();

        //בקשת GET
        public List<TodoItem> GetAll()
        {
            return _todos;
        }

        //בקשת GETBYID
        public TodoItem? GetById(int id)
        {
            return _todos.FirstOrDefault(t => t.Id == id); 
        }

        //בקשת ADD
        public (TodoItem? item, string? error) Create(string title)
        {
            bool titleExists = _todos.Any(t => t.Title.ToLower() == title.ToLower());
            if (titleExists)
                return (null, "משימה עם שם זה כבר קיימת");

            var newItem = new TodoItem
            {
                Id = _todos.Count > 0 ? _todos.Max(t => t.Id) + 1 : 1,
                Title = title,
                IsCompleted = false,
                CreatedAt = DateTime.UtcNow
            };

            _todos.Add(newItem);
            return (newItem, null);
        }

        //בקשת UPDATE
        public bool Update(int id, bool isCompleted)
        {
            var todo = GetById(id);
            if (todo == null) return false; 

            todo.IsCompleted = isCompleted; 
            return true;
        }

        //בקשת DELETE
        public bool Delete(int id)
        {
            var todo = GetById(id); 
            if (todo == null) return false;

            _todos.Remove(todo); 
            return true;
        }
    }
}