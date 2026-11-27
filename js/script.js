// 1. ЖИВОЙ ПОИСК ПО КАТАЛОГУ
const searchInput = document.getElementById('searchInput');
if (searchInput) {
    searchInput.addEventListener('input', function () {
        const query = this.value.toLowerCase();
        const books = document.querySelectorAll('.book-item');

        books.forEach(book => {
            const title = book.querySelector('.book-title').textContent.toLowerCase();
            const author = book.querySelector('.book-author').textContent.toLowerCase();
            if (title.includes(query) || author.includes(query)) {
                book.style.display = 'block';
            } else {
                book.style.display = 'none';
            }
        });
    });
}

// 2. ФИЛЬТРАЦИЯ КНИГ ПО ЖАНРАМ
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Смена активной кнопки
            filterBtns.forEach(b => {
                b.classList.remove('btn-dark', 'active');
                b.classList.add('btn-outline-dark');
            });
            this.classList.remove('btn-outline-dark');
            this.classList.add('btn-dark', 'active');

            const selectedGenre = this.getAttribute('data-genre');
            const books = document.querySelectorAll('.book-item');

            books.forEach(book => {
                if (selectedGenre === 'all' || book.getAttribute('data-genre') === selectedGenre) {
                    book.style.display = 'block';
                } else {
                    book.style.display = 'none';
                }
            });
        });
    });
}

// 3. МОДАЛЬНОЕ ОКНО БРОНИРОВАНИЯ КНИГИ
function openBookingModal(bookTitle) {
    document.getElementById('selectedBookTitle').textContent = bookTitle;
    document.getElementById('bookingAlert').classList.add('d-none');
    document.getElementById('bookingForm').reset();
    const modal = new bootstrap.Modal(document.getElementById('bookingModal'));
    modal.show();
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();
        document.getElementById('bookingAlert').classList.remove('d-none');
    });
}

// 4. ДОБАВЛЕНИЕ КНИГ НА "МОЮ ПОЛКУ" (СЧЕТЧИК И СПИСОК)
let myShelf = JSON.parse(localStorage.getItem('libraryShelf')) || [];

function updateShelfUI() {
    const countBadge = document.getElementById('shelfCount');
    const shelfList = document.getElementById('shelfList');
    if (countBadge) countBadge.textContent = myShelf.length;

    if (shelfList) {
        shelfList.innerHTML = '';
        if (myShelf.length === 0) {
            shelfList.innerHTML = '<li class="list-group-item text-muted">Список пока пуст</li>';
        } else {
            myShelf.forEach((book, index) => {
                shelfList.innerHTML += `
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        ${book}
                        <button class="btn btn-sm btn-danger" onclick="removeFromShelf(${index})">Удалить</button>
                    </li>`;
            });
        }
    }
}

function addToShelf(bookTitle) {
    if (!myShelf.includes(bookTitle)) {
        myShelf.push(bookTitle);
        localStorage.setItem('libraryShelf', JSON.stringify(myShelf));
        updateShelfUI();
        alert(`Книга «${bookTitle}» добавлена на вашу полку!`);
    } else {
        alert('Эта книга уже есть на вашей полке.');
    }
}

function removeFromShelf(index) {
    myShelf.splice(index, 1);
    localStorage.setItem('libraryShelf', JSON.stringify(myShelf));
    updateShelfUI();
}

// Инициализация полки при загрузке любой страницы
document.addEventListener('DOMContentLoaded', updateShelfUI);

// 5. КАЛЬКУЛЯТОР СРОКА ВОЗВРАТА КНИГИ (+14 ДНЕЙ)
function calculateReturnDate() {
    const dateInput = document.getElementById('borrowDate').value;
    const resultDiv = document.getElementById('returnResult');

    if (!dateInput) {
        alert('Пожалуйста, выберите дату выдачи!');
        return;
    }

    const borrowDate = new Date(dateInput);
    borrowDate.setDate(borrowDate.getDate() + 14);

    const formattedDate = borrowDate.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    resultDiv.textContent = `Книгу необходимо вернуть до: ${formattedDate}`;
    resultDiv.classList.remove('d-none');
}

// 6. ОБРАБОТКА ФОРМЫ ОФОРМЛЕНИЯ ЧИТАТЕЛЬСКОГО БИЛЕТА
const readerForm = document.getElementById('readerForm');
if (readerForm) {
    readerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('readerName').value;
        const successBox = document.getElementById('readerSuccess');
        
        successBox.textContent = `Спасибо, ${name}! Ваша заявка принята. Ждём вас с паспортом в библиотеке для получения билета.`;
        successBox.classList.remove('d-none');
        this.reset();
    });
}
