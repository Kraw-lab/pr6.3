// Завдання 3: Тестування (Варіант 9: "Хто літає?" - Перемикач)
function checkTest() {
    var result = document.testForm.animal;
    var selectedValue = "";

    // Шукаємо, який перемикач обрано
    for (var i = 0; i < result.length; i++) {
        if (result[i].checked) {
            selectedValue = result[i].value;
            break;
        }
    }

    if (selectedValue == "") {
        alert("Виберіть відповідь!");
    } else if (selectedValue == "птах") {
        alert("Правильно! Птахи літають.");
    } else {
        alert("Неправильно. Спробуйте ще раз.");
    }
}