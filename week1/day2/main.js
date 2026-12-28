// 1. 객체
const photo = {
    title: "잠자는 고양이",
    url: "cat1.jpg",
};

console.log(photo.title);
console.log(photo.price); //undefined


// 2. 배열
const photos = [
    {title: "잠자는 고양이", url: "cat1.jpg"},
    {title: "노래하는 강아지", url: "dog1.jpg"},
    {title: "춤추는 고양이", url: "cat2.jpg"},
    {title: "우는 고양이", url: "cat3.jpg"},
    {title: "잠자는 곰", url: "bear1.jpg"},
    {title: "쉬는 양", url: "sheep1.jpg"},
]

console.log(photos.length);
console.log(photos[2].title);


// 3. filter
// photos에서 제목에 "고양이"가 들어간 사진만 골라 catPhotos에 담는다
const catPhotos = photos.filter((photo) => {
    return photo.title.includes("고양이");
});

console.log(catPhotos.length);
console.log(catPhotos);


// 4. map
// catPhotos를 "제목 : 잠자는 고양이" 모양의 글자들로 바꿔 labels에 담는다
const labels = catPhotos.map((photo) => {
    return `제목 : ${photo.title}`
});

console.log(labels);

// 5. 함수로 감싸기
// 아무 검색어나 받아서, 제목에 그 검색어가 든 사진들을 돌려주는 함수 searchPhotos
function searchPhotos(search) {
    return photos.filter((photo) => {
        return photo.title.includes(search);
    });
}

console.log(searchPhotos('잠자는').length);
console.log(searchPhotos('코끼리').length);


// 6. 조건문 (어제 복습)
// 개수를 받아서 0이면 "결과가 없어요.", 아니면 "사진 3장"처럼 돌려주는 함수 getResultMessage
function getResultMessage(num) {
    if(num>0){
        return `사진 ${num}장`;
    }else{
        return '결과가 없어요.';
    }
}

console.log(getResultMessage(3));

// 7. 연결하기 (새 문제)
// 검색어를 받아서 5번으로 찾고, 그 개수를 6번에 넣어, 나온 문구를 콘솔에 찍는 함수 showResult

// function showResult(word) {
//     return console.log(getResultMessage(searchPhotos(word).length));
// }

function showResult(word) {
    const result = searchPhotos(search);
    console.log(getResultMessage(result.length));
}

showResult("고양이");
showResult("코끼리");
