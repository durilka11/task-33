$(window).on('load', function(){
    initMobileMenu();
    initPopup();
    initScrollUpButton();
    mailError();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 0;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    }
    else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}

function initPopup() {
    $('#subscribePopupButton').click(function() {
        $('#overlay').addClass('visible');
        $('#popupWindow').addClass('visible');
    });

    $('#closeButton').click(function() {
        $('#overlay').removeClass('visible');
        $('#popupWindow').removeClass('visible');
    });

    $('#popupWindow').click(function(event){
        if (event.target.id == 'popupWindow') {
            $('#overlay').removeClass('visible');
            $('#popupWindow').removeClass('visible');
        }
    });
}

function initScrollUpButton() {
    $('#scrollUpArrow').click(function() {
        var topOffset = $('#about').offset().top;   
        $('html').animate({
            scrollTop: topOffset
        }, 1000);
    });
}


document.addEventListener("DOMContentLoaded", function () {
  function mailError() {
    var form = document.getElementById("subscribeForm");
    var emailInput = document.getElementById("emailField");

    // Обработчик события отправки формы
    form.addEventListener("submit", function (event) {
      // Проверяем, пустое ли поле ввода email
      if (emailInput.value.trim() === "") {
        // Если поле пустое, предотвращаем отправку формы
        event.preventDefault();
        // Добавляем класс с CSS стилями для подсветки красным
        emailInput.classList.add("error");
        // Показываем сообщение об ошибке
        document.getElementById("errorMessage").classList.remove("hidden");
      } else {
        // Если поле не пустое, убираем класс с подсветкой
        emailInput.classList.remove("error");
        // Скрываем сообщение об ошибке
        document.getElementById("errorMessage").classList.add("hidden");
      }
    });

    // Обработчик события фокусировки на поле ввода email
    emailInput.addEventListener("focus", function () {
      // Убираем класс с подсветкой
      emailInput.classList.remove("error");
      // Скрываем сообщение об ошибке
      document.getElementById("errorMessage").classList.add("hidden");
    });
  }

  mailError(); // Вызываем функцию mailError() после загрузки DOM-дерева
});
