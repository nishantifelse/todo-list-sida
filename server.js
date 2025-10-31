const app = require('./app');
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`To-Do List API server running on http://localhost:${PORT}`);
  console.log('\nAvailable endpoints:');
  console.log('GET    /tasks - Get all tasks (use ?completed=true/false to filter)');
  console.log('GET    /tasks/:id - Get a specific task');
  console.log('POST   /tasks - Create a new task');
  console.log('PUT    /tasks/:id - Update a task');
  console.log('PATCH  /tasks/:id/complete - Mark task as complete');
  console.log('PATCH  /tasks/:id/uncomplete - Mark task as incomplete');
  console.log('DELETE /tasks/:id - Delete a task');
  console.log('DELETE /tasks - Delete all tasks');
});