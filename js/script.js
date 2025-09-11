"use strict";

const students = [
  {
    name: "Jamaldeen",
    courses: ["MAT201", "PHY203"],
    MAT201: 90,
    PHY203: 80,
    grades: [90, 80],
  },
  {
    name: "Afolabi",
    courses: ["MAT201", "PHY203", "CS230"],
    MAT201: 70,
    PHY203: 78,
    CS230: 50,
    grades: [70, 78, 50],
  },
  {
    name: "Teniola",
    courses: ["MAT201", "PHY203", "CS230"],
    MAT201: 80,
    PHY203: 90,
    CS230: 90,
    grades: [80, 90, 90],
  },
  {
    name: "Jemeel",
    courses: ["MAT201", "PHY203", "CS230"],
    MAT201: 90,
    PHY203: 80,
    CS230: 60,
    grades: [90, 80, 60],
  },
];
const tableBody = document.querySelector(".table__body");
const dropdown = document.querySelector(".dropdown__menu");
const studentGrade = document.getElementsByClassName("student__grade");
const count = document.querySelector(".count");
const average = document.querySelector(".average");
const min = document.querySelector(".min");
const max = document.querySelector(".max");

const inputName = document.querySelector(".form__input__name");
const inputCourse = document.querySelector(".form__input__course");
const inputGrade = document.querySelector(".form__input__grade");
const inputSearch = document.querySelector(".input__search");

const btnShow = document.querySelector(".btn_show");
const btnAdd = document.querySelector(".btn-add");
const btnSearch = document.querySelector(".btn-search");
const btnFilter = document.querySelector(".btn-filter");

let btnDelete;
let delArr;
const displayStudent = function (student) {
  tableBody.innerHTML = " ";
  tableBody.style.opacity = 100;
  student.forEach((stud,i) => {
    const html = `            <tr class="row">
    <td class="student student__name">${stud.name}</td>
    <td class="student student__course">${stud.courses}</td>
    <td class="student student__grade">${stud.grades}</td>
    <td class="student student__actions"><button class="btn-delete">Delete</button></td>
    </tr>`;
    tableBody.insertAdjacentHTML("beforeend", html);
    btnDelete = document.querySelectorAll(".btn-delete");
  });
};




btnShow.addEventListener("click", function () {
  displayStudent(students);
  // displayGradeAndCourse(students);
  for (let i = 0; i <= btnDelete.length - 1; i++) {
    btnDelete[i].addEventListener("click", function () {
      students.splice(i, 1);
    });
  }
  average.textContent = `Average:`;
  max.textContent = `Max:`;
  min.textContent = `Min:`;
  count.textContent = `Count: ${students.length}`;
  dropdown.value = 1;
});






let courseFilter;
let courseIndex;
btnFilter.addEventListener("click", function (e) {
  e.preventDefault();
  courseIndex = +dropdown.value;
  courseFilter = dropdown.options[courseIndex - 1].textContent;

  const filtered = students
    .map((stud) => stud)
    .filter((stud) => {
      return stud.courses.includes(courseFilter);
    });
  tableBody.innerHTML = " ";
  tableBody.style.opacity = 100;
  filtered.forEach((stud) => {
    const html = `            <tr class="row">
<td class="student student__name">${stud.name}</td>
<td class="student student__course">${courseFilter}</td>
<td class="student student__grade">${stud[courseFilter]}</td>
<td class="student student__actions"><button class="btn-delete">Delete</button></td>
                </tr>`;

    tableBody.insertAdjacentHTML("beforeend", html);
  });

  btnDelete = document.querySelectorAll(".btn-delete");
  for (let i = 0; i <= btnDelete.length - 1; i++) {
    btnDelete[i].addEventListener("click", function () {
      delete students[i][courseFilter];
      const deletedCourse = students.findIndex(
        (stud) => stud.courses[i] === courseFilter
      );
      students[i].courses.splice(deletedCourse, 1);
      students[i].grades.splice(deletedCourse, 1);
      displayStudent(students);
    });
  }
  const gradeArr = Array.from(studentGrade).map((grade) =>
    Number(grade.textContent)
  );
  let summed;
  gradeArr.reduce((sum, g, i, arr) => (summed = sum + g), 0);
  average.textContent = `Average: ${Math.floor(summed / gradeArr.length)}`;
  max.textContent = `Max: ${Math.max(...gradeArr)}`;
  min.textContent = `Min: ${Math.min(...gradeArr)}`;
  count.textContent = `Count: ${gradeArr.length}`;
  dropdown.value = 1;
});





let currentStudent;
let newStudent = { name: "", courses: [], grades: [] };
btnAdd.addEventListener("click", function (e) {
  e.preventDefault();

  students.forEach((stud) => {
    if (stud.name === inputName.value) {
      currentStudent = students.find((stud) => stud.name === inputName.value);
      if (
        currentStudent.courses.includes(inputCourse.value.toUpperCase()) ===
        false
      ) {
        currentStudent.courses.push(inputCourse.value.toUpperCase());
        currentStudent[inputCourse.value.toUpperCase()] = +inputGrade.value;
        currentStudent.grades.push(+inputGrade.value);
      }
    }
  });
  if (students.every((stud) => stud.name !== inputName.value)) {
    newStudent.name = inputName.value;
    newStudent.courses.push(inputCourse.value.toUpperCase());
    newStudent[inputCourse.value.toUpperCase()] = +inputGrade.value;
    newStudent.grades.push(+inputGrade.value);
    students.push(newStudent);
    newStudent = { name: "", courses: [], grades: [] };
  }
  inputCourse.value = inputGrade.value = inputName.value = "";
  displayStudent(students)
});





btnSearch.addEventListener("click", function (e) {
  e.preventDefault();
  // const upperCase = inputSearch.value.toLowerCase().split("")[0].toUpperCase();
  // const whole = inputSearch.value.toLowerCase().slice(1);
  // const searchValue = upperCase + whole;
  const searchValue = inputSearch.value.toLowerCase();
  const searched = students.findIndex((stud) => stud.name.toLowerCase() === searchValue);
  const ifStudentExists = students.every((stud) => stud.name.toLowerCase() !== searchValue);
  console.log(ifStudentExists)
  if (ifStudentExists) {
    students.every((stud) => {
      stud.name.toLowerCase() !== searchValue
      console.log(stud.name)
      console.log(searchValue)
      return stud.name.toLowerCase() !== searchValue
  })
    alert(students.every((stud) => stud.name.toLowerCase() !== searchValue));
    inputSearch.value = "";
  }
  tableBody.innerHTML = " ";
  tableBody.style.opacity = 100;
  const html = `            <tr class="row">
      <td class="student student__name">${students[searched].name}</td>
      <td class="student student__course">${students[searched].courses}</td>
      <td class="student student__grade">${students[searched].grades}</td>
     <td class="student student__actions"><button class="btn-delete">Delete</button></td>
      </tr>`;
  tableBody.insertAdjacentHTML("beforeend", html);
  inputSearch.value = "";
});


document.querySelector(".name-head").addEventListener("click",function(){
students.sort((a,b) => {
  console.log(a.name.localeCompare(b.name))
   return a.name.localeCompare(b.name)});
// students.forEach(stud => console.log(stud.name))
console.log(students)
displayStudent(students)
})



