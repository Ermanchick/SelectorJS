// ЭТОТ КОД ЗАПУСТИТСЯ КОГДА СТРАНИЦА ПОЛНОСТЬЮ ЗАГРУЗИТСЯ
// Думай об этом как: "когда все готово - начинаем работать"
document.addEventListener('DOMContentLoaded', function() {
    
  // 🎯 НАХОДИМ ВСЕ НУЖНЫЕ ШТУКИ НА СТРАНИЦЕ 🎯
  
  // blocksContainer - это большой ящик где лежат все наши блоки с цифрами
  // getElementById - это как сказать: "эй, найди мне элемент с id blocksContainer"
  const blocksContainer = document.getElementById('blocksContainer');
  
  // searchInput - это поле где мы будем писать цифры для поиска
  const searchInput = document.getElementById('searchInput');
  
  // clearButton - это кнопка крестик чтобы очистить поиск
  const clearButton = document.getElementById('clearSearch');
  
  
  // 🔍 ФУНКЦИЯ ПОИСКА - САМАЯ ВАЖНАЯ ШТУКА 🔍
  function searchBlocks() {
      // Берем что написал человек в поле поиска и убираем лишние пробелы
      // trim() - это как стереть пробелы в начале и конце
      const searchTerm = searchInput.value.trim();
      
      // Находим ВСЕ блоки с цифрами на странице
      // querySelectorAll - это как сказать: "найди все штуки с классом block"
      const blocks = document.querySelectorAll('.block');
      
      // hasResults - это флажок "нашли ли мы что-то?"
      // false значит "пока ничего не нашли"
      let hasResults = false;
      
      
      // 🔄 ПРОВЕРЯЕМ КАЖДЫЙ БЛОК ПО ОЧЕРЕДИ 🔄
      // forEach - это как сказать: "для каждого блока сделай вот это..."
      blocks.forEach(block => {
          // Достаем цифру из блока (из специального кармашка data-number)
          // getAttribute - это как залезть в карман и взять что там лежит
          const number = block.getAttribute('data-number');
          
          
          // ❓ ПРОВЕРЯЕМ: ПОДХОДИТ ЛЕЭТОТ БЛОК ПОД ПОИСК? ❓
          // Если поиск пустой ИЛИ цифра блока содержит то что мы ищем
          if (searchTerm === '' || number.includes(searchTerm)) {
              // 👍 ДА, ПОДХОДИТ! 👍
              
              // Показываем блок (display: block значит "показывай")
              block.style.display = 'block';
              
              // Ставим флажок "что-то нашли" в true (правда)
              hasResults = true;
              
              
              // 💡 ПОДСВЕЧИВАЕМ ЕСЛИ НАШЛИ ТО ЧТО ИСКАЛИ 💡
              // Если поиск не пустой И цифра содержит то что ищем
              if (searchTerm !== '' && number.includes(searchTerm)) {
                  // Добавляем класс highlight - это как надеть желтую жилетку на блок
                  block.classList.add('highlight');
              } else {
                  // Убираем класс highlight - снимаем желтую жилетку
                  block.classList.remove('highlight');
              }
          } else {
              // 👎 НЕТ, НЕ ПОДХОДИТ 👎
              
              // Прячем блок (display: none значит "не показывай")
              block.style.display = 'none';
              
              // Убираем подсветку если была
              block.classList.remove('highlight');
          }
      });
      
      
      // 📢 ПОКАЗЫВАЕМ СООБЩЕНИЕ ЕСЛИ НИЧЕГО НЕ НАШЛИ 📢
      // !hasResults значит "ничего не нашли" 
      // && searchTerm !== '' значит "и поиск не пустой"
      showNoResultsMessage(!hasResults && searchTerm !== '');
  }
  
  
  // 💬 ФУНКЦИЯ ДЛЯ СООБЩЕНИЯ "НИЧЕГО НЕ НАЙДЕНО" 💬
  function showNoResultsMessage(show) {
      // show - это true/false: показывать сообщение или нет
      
      // Ищем на странице сообщение "Ничего не найдено"
      let message = document.querySelector('.no-results');
      
      // Если нужно показать И сообщения еще нет
      if (show && !message) {
          // СОЗДАЕМ НОВОЕ СООБЩЕНИЕ:
          
          // Создаем div - это как взять новый листок бумаги
          message = document.createElement('div');
          
          // Добавляем класс - это как написать на листке "no-results"
          message.className = 'no-results';
          
          // Пишем текст на листке
          message.textContent = 'Ничего не найдено';
          
          // Кладем листок в наш большой ящик с блоками
          blocksContainer.appendChild(message);
      } 
      // Если НЕ нужно показывать И сообщение есть
      else if (!show && message) {
          // УДАЛЯЕМ СООБЩЕНИЕ:
          message.remove(); // Просто выкидываем листок
      }
  }
  
  
  // 🧹 ФУНКЦИЯ ДЛЯ ОЧИСТКИ ПОИСКА 🧹
  function clearSearch() {
      // Очищаем поле поиска - стираем все что там написано
      searchInput.value = '';
      
      // Запускаем поиск (он покажет все блоки так как поиск пустой)
      searchBlocks();
      
      // Ставим курсор обратно в поле поиска (фокус)
      searchInput.focus();
  }
  
  
  // 🎮 НАСТРАИВАЕМ КНОПКИ И РЕАКЦИИ 🎮
  // Теперь говорим кнопкам: "когда происходит событие - делай вот это"
  
  // Когда человек печатает в поле поиска - запускаем поиск
  // 'input' - событие "когда печатают"
  searchInput.addEventListener('input', searchBlocks);
  
  // Когда нажимают на кнопку крестик - очищаем поиск
  // 'click' - событие "когда кликают мышкой"
  clearButton.addEventListener('click', clearSearch);
  
  // Когда нажимают клавишу в поле поиска
  searchInput.addEventListener('keypress', function(e) {
      // e - это информация о том, какую клавишу нажали
      
      // Если нажали Enter (клавиша Ввода)
      if (e.key === 'Enter') {
          // Запускаем поиск
          searchBlocks();
      }
  });
  
  // Когда нажимают и удерживают клавишу в поле поиска
  searchInput.addEventListener('keydown', function(e) {
      // Если нажали Escape (клавиша Esc)
      if (e.key === 'Escape') {
          // Очищаем поиск
          clearSearch();
      }
  });
});