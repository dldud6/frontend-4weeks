# 개념 정리

## .DS_Store와 .gitignore
- `.DS_Store`는 맥의 Finder가 폴더 보기 설정을 저장하려고 자동으로 만드는 숨김 파일이다
- 코드와 상관없으니 깃에 올리지 않는다
- `.gitignore`에 `.DS_Store`라고 적으면 깃이 무시한다
- 이미 올라간 파일은 `git rm --cached 파일경로`로 깃에서만 뺀다


## `var`, `let`, `const` 차이

**`var` : 예전 방식, 지금은 거의 쓰지 않는다**
- 값을 다시 담을 수 있다
- 같은 이름으로 또 만들어도 에러가 나지 않아서, 실수로 덮어써도 모른다
- `if`나 `for`의 `{ }`안에서 만들어도 밖에서 쓸 수 있다 (함수 안에서 만든 것만 밖에서 못 쓴다)
- 만들기 전 줄에서 써도 에러 없이 `undefined`가 나온다

**`let`: 값이 바뀔 때 쓴다**
- 값을 다시 담을 수 있다 
- 같은 `{ }`에서 같은 이름으로 또 만들면 에러가 난다
- `{ }` 안에서 만들면 그 안에서만 쓸 수 있다
- 만들기 전 줄에서 쓰면 에러가 난다 

**`const`: 값이 바뀌지 않을 때 쓴다**
- 값을 다시 담으면 에러가 난다. 
- 객체나 배열을 담으면 그 안의 내용은 바꿀 수 있다
```js
    const photo = { title: "고양이" };
    photo.title = "강아지";   // 된다: 상자 속 내용만 바꿈
    photo = {};                     // 에러: 상자를 통째로 바꾸려고 함
```

**왜 `var` 대신 `let`과 `const`를 쓰는 이유**
- `var`는 실수해도 조용히 넘어가지만 `let`과 `const`는 에러로 바로 알려준다
- 기본은 `const`를 쓰고 값을 바꿔야 하는 때만 `let`을 쓴다

## undefined, null, NaN

- `undefined` : 값을 아직 넣지 않은 상태 (자동으로 생긴다)
- `null` : 비어 있다는 뜻으로 일부러 넣은 값
- `NaN`: 숫자로 계산할 수 없을 때 나오는 값. 예: `Number("고양이")`
-  `NaN === NaN` 은 `false`라서 `Number.isNaN()`으로 확인한다

## 원시값과 객체
- 원시값: 문자열, 숫자, 불린, `undefined`, `null`, 심볼, BigInt
- 객체: 원시값이 아닌 나머지. 배열과 함수도 객체다
- 원시값은 복사하면 값이 따로 생겨서 하나를 바꿔도 다른 하나는 그대로다
- 객체는 변수에 옮겨 담아도 같은 객체를 가리켜서 한쪽 내용을 바꾸면 다른 쪽도 바뀐다

## 메서드
- 객체에 붙어있는 함수. 점을 찍어서 부른다
- 예 : `photos.filter()`, `console.log`, `.includes()`

## map, filter, forEach
- `map`: 하나씩 바꿔서 같은 개수의 새 배열을 돌려준다
- `filter`: 조건에 맞는 것만 골라 새 배열을 돌려준다
- `forEach`: 하나씩 실행만 하고 돌려주는 값이 없다

## 화살표 함수
- 함수를 짧게 쓰는 방법
- 한 줄이면 `{ }`와 `return`을 함께 생략할 수 있다
```js
// 1. 일반 함수
function add(a, b) { 
    return a + b;
}

// 2. 화살표 함수: function 대신 => 
const add = (a,b) => {
    return a + b;
}

// 3. { }를 쓰면 return도 꼭 써야 한다 
const add = (a, b) => { a + b };  // undefined가 나온다

// 4. 한 줄이면 { }와 return을 함께 생략
const add = (a,b) => a+b;
```

## 일반 함수와 화살표 함수의 차이
- 화살표 함수는 자기 `this`가 없어서, 자기를 감싼 **일반 함수**의 `this`를 쓴다. 없으면 맨 바깥의 `this`(`window`)를 쓴다
- 순서 : `function`으로 선언한 함수는 선언하기 전 줄에서도 부를 수 있지만, `const`에 담은 화살표 함수는 안 된다

## 구조 분해 할당
- 객체나 배열에서 값을 꺼내 바로 변수에 담는 방법
- 객체는 이름으로, 배열은 순서로 꺼낸다
```js
//객체
const photo = { title: "잠자는 고양이", url: "cat1.jpg" };

// 원래 방식: photo를 두 번 쓴다
const title = photo.title;
const url = photo.url;

// 구조 분해 할당: 한 줄로 꺼낸다
const { title, url } = photo;

console.log(title); // 잠자는 고양이

//배열
const animals = ["고양이", "강아지", "곰"];
const [first, second] = animals;

console.log(first);  // 고양이
console.log(second); // 강아지
```

## 삼항식
- `조건 ? 참일 때 값 : 거짓일 때 값`
- 짧은 `if/else`를 한 줄로 쓸 때 쓴다. 조건이 여러 개면 `if`가 읽기 쉽다
```js
const message = num > 0 ? `사진 ${num}장` : `결과가 없어요.`
```

