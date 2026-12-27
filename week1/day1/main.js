//변수
const keyword = "고양이"; // 값이 안 바뀌니까 const
let count = 0;
count = 12;

console.log(keyword);
console.log(count);

//함수
function addWon(price) {
    return price + "원";
}

console.log(addWon(3000));


//조건문
function getTicket(age) {
    if (age <= 19) {
        return "무료";
    }
    return "유료";
}

console.log(getTicket(18));
console.log(getTicket(20));



function getSearchMessage(search) {
    if(search === '') {
        return "검색어를 입력하세요.";
    }
    return search + " 검색 중";
}

console.log(getSearchMessage('고양이'));
console.log(getSearchMessage('강아지'));
console.log(getSearchMessage(''));

function getResultMessage(result) {
    if(result === 0) {
        return "결과가 없어요.";
    }
    return  `사진 ${result}장`;
}

console.log(getResultMessage(0));
console.log(getResultMessage(4));
