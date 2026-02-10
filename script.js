// گرفتن عناصر از HTML
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// رویداد کلیک روی دکمه Add
addBtn.addEventListener("click", addTask);

// اضافه کردن با Enter
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// تابع اضافه کردن تسک
function addTask() {
  // گرفتن متن input و حذف فاصله‌های اضافی
  const taskText = taskInput.value.trim();

  // اگر input خالی بود، کاری نکن
  if (taskText === "") return;

  // ساخت li
  const li = document.createElement("li");

  // بخش چپ (چک‌باکس + متن)
  const leftDiv = document.createElement("div");
  leftDiv.className = "task-left";

  // چک‌باکس
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  // متن تسک
  const span = document.createElement("span");
  span.innerText = taskText;

  // اضافه کردن چک‌باکس و متن به بخش چپ
  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // آیکن حذف
  const deleteBtn = document.createElement("span");
  deleteBtn.innerText = "🗑";
  deleteBtn.className = "delete";

  // حذف آیتم با کلیک
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  // اضافه کردن بخش‌ها به li
  li.appendChild(leftDiv);
  li.appendChild(deleteBtn);

  // اضافه کردن li به لیست
  taskList.appendChild(li);

  // خالی کردن input
  taskInput.value = "";
}