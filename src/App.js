import './App.css';
import BookList from './BookList';
import BookModal from './BookModal';

let appState = {
  books: [],
  showModal: false,
  editingBook: null
};

let root = null;

function setRoot(r) {
  root = r;
}

function renderApp() {
  if (root) {
    root.render(<App />);
  }
}

function handleSubmit(bookData) {
  if (appState.editingBook) {
    appState.books = appState.books.map(book => 
      book.id === appState.editingBook.id ? { ...book, ...bookData } : book
    );
  } else {
    appState.books = [...appState.books, { id: Date.now(), ...bookData }];
  }
  appState.showModal = false;
  appState.editingBook = null;
  renderApp();
}

function deleteBook(id) {
  appState.books = appState.books.filter(book => book.id !== id);
  renderApp();
}

function openModal() {
  appState.showModal = true;
  appState.editingBook = null;
  renderApp();
}

function editBook(book) {
  appState.editingBook = book;
  appState.showModal = true;
  renderApp();
}

function closeModal() {
  appState.showModal = false;
  appState.editingBook = null;
  renderApp();
}

function App() {
  return (
    <div className="app">
      <div className="header">
        <h1>도서 목록 관리 시스템</h1>
        <p>총 {appState.books.length}권의 도서가 등록되어 있습니다</p>
        <button onClick={openModal} className="add-button">
          새 도서 추가
        </button>
      </div>
      
      <BookList 
        books={appState.books}
        onEdit={editBook}
        onDelete={deleteBook}
      />

      {appState.showModal && (
        <BookModal 
          onClose={closeModal}
          onSubmit={handleSubmit}
          book={appState.editingBook}
        />
      )}
    </div>
  );
}

function loadInitialData() {
  fetch('/my_data.json')
    .then(res => res.json())
    .then(data => {
      appState.books = data;
      renderApp();
    })
    .catch(() => {
      appState.books = [];
      renderApp();
    });
}

export default App;
export { setRoot, renderApp, loadInitialData };
