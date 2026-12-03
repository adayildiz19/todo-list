let todos = JSON.parse(localStorage.getItem("todos")) || [];

function kaydet() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function ekle(metin) {
    todos.push({ id: Date.now(), text: metin, completed: false});
    kaydet();
}

function sil(id) {
    todos = todos.filter(t => t.id !== id);
    kaydet();
}

function tamamla(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
    kaydet();
}