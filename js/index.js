const 정답 = "APPLE"; //정답지정

let index = 0;
let attempt = 0; //몇번시도했는가
let timer;

function appStart() {
  const displayGameover = () => {
    const div = document.createElement("div"); //createElement div를 추가
    div.innerText = "게임이 종료되었습니다";
    div.style =
      "display:flex; justify-content:center; align-items:center; position:absolute; top:40vh; left:45vw; background-color:blue; width:200px; height:100px;"; //css에서 작성하던것들 body를 기준으로 될것
    document.body.appendChild(div); //document.body 밑에 appendChild를 사용해 div를 추가한다
  };
  const nextLine = () => {
    //다음줄로 바꿔주기
    if (attempt === 6) return gameover; //6번째 신호이면 nextline안가고 게임오버시키기
    attempt += 1;
    index = 0;
  };
  const gameover = () => {
    window.removeEventListener("keydown", handleKeydown);
    displayGameover();
    clearInterval(timer);
  }; //게임종료 조건
  const handleEnterKey = () => {
    let 맞은_갯수 = 0;
    let isCorrect = true; //  정답 여부 체크용

    for (let i = 0; i < 5; i++) {
      const block = document.querySelector(
        `.board-column[data-index='${attempt}${i}']`
      );
      const 입력한_글자 = block.innerText;
      const 정답_글자 = 정답[i];
      if (입력한_글자 === 정답_글자) {
        맞은_갯수 += 1;
        block.style.background = "#6AAA64";
        updateKeyboardColor(입력한_글자, "#6AAA64"); //키보드색
      } else if (정답.includes(입력한_글자)) {
        block.style.background = "#C9B458";
        updateKeyboardColor(입력한_글자, "#C9B458"); //키보드색
        isCorrect = false; //하나라도 다르면
      } else {
        block.style.background = "#787C7E";
        updateKeyboardColor(입력한_글자, "#787C7E"); //키보드색
        isCorrect = false; //하나라도 다르면
      }

      block.style.color = "white";
    }
    //애니메이션
    const currentRow = document.querySelectorAll(
      `.board-column[data-index^='${attempt}']`
    );

    if (isCorrect) {
      currentRow.forEach((block) => {
        block.classList.add("correct-bounce"); // ✅ 정답 효과
      });
      setTimeout(() => {
        currentRow.forEach((block) => block.classList.remove("correct-bounce"));
      }, 600);
      gameover(); // ✅ 정답이면 게임 종료
    } else {
      currentRow.forEach((block) => {
        block.classList.add("wrong-shake"); // ✅ 오답 효과
      });
      setTimeout(() => {
        currentRow.forEach((block) => block.classList.remove("wrong-shake"));
      }, 500);
      nextLine(); // 오답이면 다음 줄로
    }
  };

  //엔터키
  //정답확인

  const handleKeydown = (event) => {
    const key = event.key.toUpperCase();
    const keyCode = event.keyCode;
    const thisBlock = document.querySelector(
      `.board-column[data-index='${attempt}${index}']`
      //시도 하면  칸
    );

    const handleBackspace = () => {
      if (index > 0) {
        const preBlock = document.querySelector(
          `.board-column[data-index='${attempt}${index - 1}']`
        );

        preBlock.innerText = "";
      }
      if (index !== 0) index -= 1;
      //시도 하면  칸
    }; // 글자 지우기

    if (event.key === "Backspace") handleBackspace();
    else if (index === 5) {
      if (event.key === "Enter") handleEnterKey();
      else return;
    } else if (65 <= keyCode && keyCode <= 90) {
      thisBlock.innerText = key;
      index += 1;
    }

    if (index === 5) return; //index가 5가되면 리턴해서 아래 함수 시행 안됨
  };
  //키보드 색상 함수
  const updateKeyboardColor = (key, color) => {
    const keyElement = document.querySelector(`[data-key='${key}']`);
    if (!keyElement) return;

    keyElement.classList.remove("key-correct", "key-wrong", "key-exist");
    if (color === "#6AAA64") keyElement.classList.add("key-correct");
    else if (color === "#C9B458") keyElement.classList.add("key-exist");
    else keyElement.classList.add("key-wrong");
  };
  //화면 키보드 클릭 처리 함수
  const handleClickKey = (event) => {
    const key = event.currentTarget.dataset.key; // 클릭한 키의 data-key값

    if (key === "BACK") {
      if (index > 0) {
        const preBlock = document.querySelector(
          `.board-column[data-index='${attempt}${index - 1}']`
        );
        preBlock.innerText = "";
        index -= 1;
      }
      return;
    }

    if (key === "ENTER") {
      if (index === 5) handleEnterKey();
      return;
    }

    if (index < 5 && /^[A-Z]$/.test(key)) {
      const thisBlock = document.querySelector(
        `.board-column[data-index='${attempt}${index}']`
      );
      thisBlock.innerText = key;
      index += 1;
    }
  };
  //게임 시작할 때 기존 키보드 색 초기화
  document
    .querySelectorAll(".keyboard-column, .keyboard-column_wide")
    .forEach((key) => {
      key.classList.remove("key-correct", "key-exist", "key-wrong"); // ← 추가됨
    });

  //화면 키보드 요소 선택 , 클릭 이벤트 등록
  const keyboardKeys = document.querySelectorAll(
    ".keyboard-column, .keyboard-column_wide"
  );
  keyboardKeys.forEach((key) => {
    key.addEventListener("click", handleClickKey);
  });

  const startTimer = () => {
    const 시작_시간 = new Date();
    function setTime() {
      const 현재_시간 = new Date();
      const 흐른_시간 = new Date(현재_시간 - 시작_시간);
      const 분 = 흐른_시간.getMinutes().toString().padStart(2, "0");
      const 초 = 흐른_시간.getSeconds().toString().padStart(2, "0");
      const timediv = document.querySelector("#timer");
      timediv.innerText = `${분};${초}`;
    }
    timer = setInterval(setTime, 1000);
  };
  startTimer();
  window.addEventListener("keydown", handleKeydown);
}

appStart();
