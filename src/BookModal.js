
function BookModal(props) {
  const { book, onClose, onSubmit } = props;

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value.trim();
    const author = form.author.value.trim();
    const year = form.year.value.trim();
    const genre = form.genre.value;

    if (title && author && year && genre) {
      onSubmit({ title, author, year: Number(year), genre });
    }
  }

  function handleOverlayClick(e) {
    onClose();
  }

  function handleContentClick(e) {
    e.stopPropagation();
  }

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="modal-content" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>{book ? '도서 정보 수정' : '새 도서 추가'}</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label>제목</label>
              <input
                type="text"
                name="title"
                defaultValue={book ? book.title : ''}
                placeholder="도서 제목"
              />
            </div>
            
            <div className="form-group">
              <label>저자</label>
              <input
                type="text"
                name="author"
                defaultValue={book ? book.author : ''}
                placeholder="저자명"
              />
            </div>
            
            <div className="form-group">
              <label>출판년도</label>
              <input
                type="number"
                name="year"
                defaultValue={book ? book.year : ''}
                placeholder="출판년도"
              />
            </div>
            
            <div className="form-group">
              <label>장르</label>
              <select name="genre" defaultValue={book ? book.genre : ''}>
                <option value="">장르 선택</option>
                <option value="소설">소설</option>
                <option value="과학">과학</option>
                <option value="역사">역사</option>
                <option value="프로그래밍">프로그래밍</option>
                <option value="판타지">판타지</option>
                <option value="로맨스">로맨스</option>
                <option value="미스터리">미스터리</option>
              </select>
            </div>
          </div>
          
          <div className="modal-footer">
            <button type="button" className="cancel-button" onClick={onClose}>
              취소
            </button>
            <button type="submit" className="submit-button">
              {book ? '수정' : '추가'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookModal;
