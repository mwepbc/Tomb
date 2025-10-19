let coins_text = document.querySelector(".coins p");

let menu = document.querySelector("article .menu");
let level_menu = document.querySelector(".level_x p");
let boost = document.querySelector(".boost");

let star1 = document.getElementById("star1");
let star2 = document.getElementById("star2");
let star3 = document.getElementById("star3");

let star1_d = document.getElementById("star1_d");
let star2_d = document.getElementById("star2_d");
let star3_d = document.getElementById("star3_d");

let hub = document.querySelector("header");

//let play_btn = ;
let canvas = document.querySelector("#gameZone");
let context = canvas.getContext("2d");

let hub_elements_to_hide = [
  document.querySelector(".logo"),
  document.querySelector("article .play"),
];
let hub_elements_to_view = [
  document.querySelector(".coins"),
  document.querySelector(".pause"),
];

let size = 30;

function play(level) {
  player.level = level;
  updateText();
  //hideElement(play_btn);

  hub_elements_to_hide.forEach((element) => {
    hideElement(element);
  });
  hub_elements_to_view.forEach((element) => {
    viewElement(element);
  });

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  render();
  genMap();

  animationInterval(player_property);
  animationInterval(fire_property);
  animationInterval(dot_property);
  animationInterval(exit_property);
  animationInterval(enemy_property);
  animationInterval(cat_property);
}

function hideElement(element) {
  element.style.display = "none";
}

function viewElement(element) {
  element.style.display = "flex";
}

function updateText() {
  coins_text.innerHTML = player.coin_count;

  if (player.level != 0) {
    level_menu.innerHTML = `УРОВЕНЬ ${player.level}`;
  }

  switch (player.star_count) {
    case 0:
      viewElement(star1_d);
      viewElement(star2_d);
      viewElement(star3_d);

      hideElement(star1);
      hideElement(star2);
      hideElement(star3);
      break;
    case 1:
      viewElement(star1);
      hideElement(star1_d);
      break;
    case 2:
      viewElement(star2);
      hideElement(star2_d);
      break;
    case 3:
      viewElement(star3);
      hideElement(star3_d);
      break;
    default:
      break;
  }
}

function render(showCeils = false) {
  context.clearRect(0, 0, canvas.width, canvas.height);

  for (let item = 0; item < map.length; item++) {
    if (map[item].type != null) {
      if (
        map[item].type.name != "torch" &&
        map[item].type.name != "enemy" &&
        map[item].type.name != "dot" &&
        map[item].type.name != "exit" &&
        map[item].type.name != "cat"
      ) {
        context.drawImage(
          map[item].type.img,
          map[item].x,
          map[item].y,
          size,
          size
        );
      }
    }
  }

  if (player.level != 0) {
    drawAnimate(
      player.img,
      player_property.count_frame,
      player_property.select_frame,
      player.position
    );
    // context.drawImage(
    //   player.img, //картинка
    //   player.position.x, //координаты по x
    //   player.position.y, //координаты по y
    //   size, //ширина
    //   size //высота
    // );
  }

  renderAnimation(fire_property, "torch");
  renderAnimation(dot_property, "dot");
  renderAnimation(exit_property, "exit");
  renderAnimation(cat_property, "cat");
  renderEnemy();

  // renderCeil(map);

  requestAnimationFrame(render);
}

function renderCeil(map) {
  context.strokeStyle = "#FFFFFF";
  context.fillStyle = "#FFFFFF";

  for (let item = 0; item < map.length; item++) {
    context.strokeRect(map[item].x, map[item].y, size, size);
    context.fillText(item, map[item].x + size / 3, map[item].y + size / 3);
  }
}

let map = [];

function genMap() {
  map = [];
  for (let x = 0; x < canvas.width; x += size) {
    for (let y = 0; y < canvas.height; y += size) {
      map.push({
        x: x,
        y: y,
        type: null,
      });
    }
  }

  level(player.level);
}

function gameOver() {
  clearInterval(player.move);
  player.move = null;
  player.direction = "";
  player.img.src = "assets/img/player/player_anim.png";

  player.coin_count = 0;
  player.star_count = 0;
  player.speed = 5;

  updateText();
  hideElement(boost);
  enemies = [];
  genMap();
}

function boost_timer(image, seconds) {
  viewElement(boost);

  document.querySelector(".boost img").src = image.src;
  document.querySelector(".boost p").innerHTML = `: ${seconds}`;

  let timer = setInterval(function () {
    seconds--;
    document.querySelector(".boost p").innerHTML = `: ${seconds}`;

    if (seconds <= 0) {
      clearInterval(timer);
      hideElement(boost);
    }
  }, 1000);
}
