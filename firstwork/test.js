// const students = [
//   {
//     id: 1,
//     name: "Amine",
//     field: "Development",
//     grades: [15, 12, 18]
//   },
//   {
//     id: 2,
//     name: "Sara",
//     field: "Design",
//     grades: [17, 16, 14]
//   },
//   {
//     id: 3,
//     name: "Yassine",
//     field: "Development",
//     grades: [8, 10, 9]
//   },
//   {
//     id: 4,
//     name: "Meriem",
//     field: "Marketing",
//     grades: [14, 19, 16]
//   },
//   {
//     id: 5,
//     name: "Omar",
//     field: "Development",
//     grades: [11, 13, 15]
//   }
// ];


// //1


// function calculateAverage(student){
//     let somme;
//     let stud =students.find((item)=>item.name==student);
//     somme=stud.grades.reduce((a,b)=>a+b,0)
//     let moyenne =somme/stud.grades.length;
//     console.log(moyenne)
//     getStudentResult(moyenne)
// }
// calculateAverage("Yassine")

// function getStudentResult(moyenne){
//     if(moyenne>=12) {console.log("admis");}
//     else console.log("not admis");
// }

// function getStudentsByField(students, field){
//     let tab = students.filter((student)=>student.field==field);
//     console.log(tab)
// }

// getStudentsByField(students, "Development")

// function getSuccessfulStudents(students) {
//     let tabMoyennes=[];
//     students.forEach((item)=>{
//         let somme;
//         somme= item.grades.reduce((a,b)=>a+b,0);
//         let moyenne =somme/item.grades.length;
//         if(moyenne>=12 ){
//             tabMoyennes.push(item);
//         }
//     })
    
//     console.log(tabMoyennes);
    
// }
// getSuccessfulStudents(students)


// function getBestStudent(students){
//     let tabMoyennes=[];
//     let max=0;
//     let meilleurmoy;
//     students.forEach((item)=>{
//         let somme;
//         somme= item.grades.reduce((a,b)=>a+b,0);
//         let moyenne =somme/item.grades.length;
//         if(moyenne>=12 ){
//             tabMoyennes.push(item);
//         }
//         if(max<moyenne) {
//             max=moyenne;
//             meilleurmoy=item;
//         }
//     })
//     console.log(meilleurmoy);
    
// }
// getBestStudent(students);



// function addGrade(students, studentId, grade){
//     let student=students.find((item)=>item.id==studentId);
//     if (student) student.grades.push(grade);
//     else return;
    
// }

// addGrade(students, 6, 12);

// console.log(students);
