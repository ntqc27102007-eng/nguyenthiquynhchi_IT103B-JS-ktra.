let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "male" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "femala" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "male" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "female" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "male" }
];

function sortFemaleStudents(list) {
    const females = list.filter(s => s.gender === "female");
    return females.sort((a, b) => b.score - a.score);
}

function getPassedNames(list) {
    return list
        .filter(s => s.score >= 5.0)
        .map(s => s.name);
}

function averageMaleScore(list) {
    const males = list.filter(s => s.gender === "male");
    const total = males.reduce((sum, s) => sum + s.score, 0);
    return (total / males.length).toFixed(1);
}
console.log("Nữ sinh sắp xếp theo điểm giảm dần:");
console.log(sortFemaleStudents(students));

console.log("Danh sách sinh viên đạt yêu cầu:");
console.log(getPassedNames(students));

console.log("Điểm trung bình sinh viên nam:");
console.log(averageMaleScore(students));


