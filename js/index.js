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
    if (attempts === 6) return gameover; //6번째 신호이면 nextline안가고 게임오버시키기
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

    for (let i = 0; i < 5; i++) {
      const block = document.querySelector(
        `.board-column[data-index='${attempt}${i}']`
      );
      const 입력한_글자 = block.innerText;
      const 정답_글자 = 정답[i];
      if (입력한_글자 === 정답_글자) {
        맞은_갯수 += 1;
        block.style.background = "#6AAA64";
      } else if (정답.includes(입력한_글자)) block.style.background = "#C9B458";
      else block.style.background = "#787C7E";
      block.style.color = "white";
    }
    if (맞은_갯수 === 5) gameover();
    else nextLine();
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
