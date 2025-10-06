// Завдання 1
function getRow(firstRow, secondRow, letter) {
  let count1 = 0
  let count2 = 0

  for (let i = 0; i < firstRow.length; i++) {
    if (firstRow.charAt(i).toLowerCase() === letter.toLowerCase()) {
      count1++
    }
  }

  for (let i = 0; i < secondRow.length; i++) {
    if (secondRow.charAt(i).toLowerCase() === letter.toLowerCase()) {
      count2++
    }
  }

  if (count1 > count2) return firstRow
  else if (count2 > count1) return secondRow
  else return "Кількість літер однакова"
}

function task1() {

  let first = "Slow and steady wins the race"
  let second = "You can say that again"

  let letter = prompt("Яку літеру потрібно порахувати?", "a")

  if (letter === null || letter === "") {
    alert("Ви не ввели літеру")
    return
  }

  let result = getRow(first, second, letter)
  alert("Результат: " + result)
}


function formattedPhone(phone) {
  let digits = phone.replace(/\D/g, "") 

  if (digits.length === 12 && digits.startsWith("380")) {
    let code = digits.slice(2, 5)
    let part1 = digits.slice(5, 8)
    let part2 = digits.slice(8, 10)
    let part3 = digits.slice(10, 12)
    return "+38 (" + code + ") " + part1 + "-" + part2 + "-" + part3
  }

  if (digits.length === 11 && digits.startsWith("80")) {
    let code = digits.slice(1, 4)
    let part1 = digits.slice(4, 7)
    let part2 = digits.slice(7, 9)
    let part3 = digits.slice(9, 11)
    return "+38 (" + code + ") " + part1 + "-" + part2 + "-" + part3
  }

  if (digits.length === 10 && digits.startsWith("0")) {
    let code = digits.slice(0, 3)
    let part1 = digits.slice(3, 6)
    let part2 = digits.slice(6, 8)
    let part3 = digits.slice(8, 10)
    return "+38 (" + code + ") " + part1 + "-" + part2 + "-" + part3
  }

  return "Формат номера неправильний"
}

function task2() {
  let phone = prompt("Введіть номер телефону (наприклад +380664567890 або 0671234567):", "+380664567890")
  let result = formattedPhone(phone)
  alert("Відформатований номер: " + result)
}
