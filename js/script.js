const signUp = document.querySelector('.signUp');
const registerForm = document.querySelector('.middle-right');
let studentData = document.querySelector('.student-data');
let s_d_content = document.querySelectorAll('.s-d-content');


signUp.addEventListener(
    'click',
    () => {
        registerForm.classList.toggle('register-form');
        // document.body.style.overflow = 'hidden';
        document.body.classList.toggle('.body-class');
    }
)

let temp = 0;
// console.log(studentData.children);

// setInterval(
//     () => {
//         for (let data of studentData.children) {
//             // console.log(data);
//             temp++;
//             data.style.transform = `translateX(-${temp * 150}%)`
//         }

//         if (studentData.children.length - 1 < temp) {
//             temp = 0;
//             // console.log(studentData.children.length, temp);
//         }
//     },
//     3000
// )

